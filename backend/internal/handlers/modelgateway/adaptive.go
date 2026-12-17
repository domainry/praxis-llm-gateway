package modelgateway

import (
	"os"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

const (
	defaultCircuitFailureThreshold = 3
	defaultCircuitCooldown         = 30 * time.Second
)

type circuitStatus string

const (
	circuitClosed   circuitStatus = "closed"
	circuitOpen     circuitStatus = "open"
	circuitHalfOpen circuitStatus = "half_open"
)

type circuitEntry struct {
	status              circuitStatus
	consecutiveFailures int
	openedAt            time.Time
	probeInFlight       bool
	lastUpdatedAt       time.Time
}

// RouteHistory is local to one gateway instance. Never retain prompts, credentials or user IDs.
type RouteHistory struct {
	mu               sync.Mutex
	samples          map[targetKey][]observation
	circuits         map[targetKey]*circuitEntry
	ejectionsTotal   int64
	recoveriesTotal  int64
	failureThreshold int
	cooldown         time.Duration
}

type targetKey [6]string

type observation struct {
	at       time.Time
	failed   bool
	duration time.Duration
}

// ConfigureCircuit overrides the circuit-breaker failure threshold and cooldown window.
func (h *RouteHistory) ConfigureCircuit(failureThreshold int, cooldown time.Duration) {
	if h == nil {
		return
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	if failureThreshold > 0 {
		h.failureThreshold = failureThreshold
	}
	if cooldown > 0 {
		h.cooldown = cooldown
	}
}

func (h *RouteHistory) thresholdLocked() int {
	if h.failureThreshold > 0 {
		return h.failureThreshold
	}
	if raw := strings.TrimSpace(os.Getenv("PRAXIS_MODEL_CIRCUIT_FAILURE_THRESHOLD")); raw != "" {
		if parsed, err := strconv.Atoi(raw); err == nil && parsed > 0 {
			h.failureThreshold = parsed
			return parsed
		}
	}
	h.failureThreshold = defaultCircuitFailureThreshold
	return h.failureThreshold
}

func (h *RouteHistory) cooldownLocked() time.Duration {
	if h.cooldown > 0 {
		return h.cooldown
	}
	if raw := strings.TrimSpace(os.Getenv("PRAXIS_MODEL_CIRCUIT_COOLDOWN_SECONDS")); raw != "" {
		if parsed, err := strconv.ParseFloat(raw, 64); err == nil && parsed > 0 {
			h.cooldown = time.Duration(parsed * float64(time.Second))
			return h.cooldown
		}
	}
	h.cooldown = defaultCircuitCooldown
	return h.cooldown
}

func historyKey(r domain.RouteDecision, t domain.ResolvedRouteTarget) targetKey {
	return targetKey{r.TenantID, r.RouteKey, r.RouteRevision, t.ConnectionKey, t.ConnectionRevision, t.UpstreamModel}
}

func historyOf(c any) *RouteHistory {
	if h, ok := c.(interface{ RoutingHistory() *RouteHistory }); ok {
		return h.RoutingHistory()
	}
	return nil
}

func (h *RouteHistory) record(r domain.RouteDecision, t domain.ResolvedRouteTarget, now time.Time, d time.Duration, failed bool) {
	if h == nil {
		return
	}
	k := historyKey(r, t)
	h.mu.Lock()
	defer h.mu.Unlock()
	if h.samples == nil {
		h.samples = make(map[targetKey][]observation)
	}
	if h.circuits == nil {
		h.circuits = make(map[targetKey]*circuitEntry)
	}
	if _, ok := h.samples[k]; !ok && len(h.samples) >= 4096 {
		for key := range h.samples {
			delete(h.samples, key)
			delete(h.circuits, key)
			break
		}
	}
	s := append(h.samples[k], observation{now, failed, d})
	if len(s) > 20 {
		s = s[len(s)-20:]
	}
	h.samples[k] = s

	entry := h.circuits[k]
	if entry == nil {
		entry = &circuitEntry{status: circuitClosed}
		h.circuits[k] = entry
	}
	entry.lastUpdatedAt = now
	if failed {
		entry.consecutiveFailures++
		entry.probeInFlight = false
		threshold := h.thresholdLocked()
		if entry.status == circuitHalfOpen || entry.consecutiveFailures >= threshold {
			if entry.status != circuitOpen {
				h.ejectionsTotal++
			}
			entry.status = circuitOpen
			entry.openedAt = now
		}
		return
	}
	// Success: reset failure streak and recover any open/half-open circuit.
	prev := entry.status
	entry.consecutiveFailures = 0
	entry.probeInFlight = false
	entry.status = circuitClosed
	if prev == circuitOpen || prev == circuitHalfOpen {
		h.recoveriesTotal++
	}
}

// filterHealthy removes currently-ejected (open) targets from plan while preserving order,
// transitions expired open circuits into half-open for single-request recovery probing,
// and falls back to the oldest-opened target if every candidate is currently ejected.
func (h *RouteHistory) filterHealthy(r domain.RouteDecision, plan []domain.ResolvedRouteTarget, now time.Time) []domain.ResolvedRouteTarget {
	if h == nil || len(plan) <= 1 {
		return plan
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	cooldown := h.cooldownLocked()
	healthy := make([]domain.ResolvedRouteTarget, 0, len(plan))
	var oldestOpenIdx = -1
	var oldestOpenedAt time.Time

	for idx, t := range plan {
		k := historyKey(r, t)
		entry := h.circuits[k]
		if entry == nil || entry.status == circuitClosed {
			healthy = append(healthy, t)
			continue
		}
		if entry.status == circuitOpen {
			if !entry.openedAt.IsZero() && now.Sub(entry.openedAt) >= cooldown {
				entry.status = circuitHalfOpen
				entry.probeInFlight = true
				healthy = append(healthy, t)
				continue
			}
			if oldestOpenIdx < 0 || entry.openedAt.Before(oldestOpenedAt) {
				oldestOpenIdx = idx
				oldestOpenedAt = entry.openedAt
			}
			continue
		}
		// circuitHalfOpen: allow only one concurrent probe to prevent upstream stampede.
		if !entry.probeInFlight {
			entry.probeInFlight = true
			healthy = append(healthy, t)
			continue
		}
		if oldestOpenIdx < 0 || entry.openedAt.Before(oldestOpenedAt) {
			oldestOpenIdx = idx
			oldestOpenedAt = entry.openedAt
		}
	}
	if len(healthy) > 0 {
		return healthy
	}
	if oldestOpenIdx >= 0 {
		return []domain.ResolvedRouteTarget{plan[oldestOpenIdx]}
	}
	return plan
}

// CircuitSummary reports aggregate circuit-breaker health for gateway monitoring.
func (h *RouteHistory) CircuitSummary(now time.Time) (total, open, halfOpen int, ejections, recoveries int64) {
	if h == nil {
		return 0, 0, 0, 0, 0
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	cooldown := h.cooldownLocked()
	for _, entry := range h.circuits {
		if entry == nil {
			continue
		}
		if !entry.lastUpdatedAt.IsZero() && now.Sub(entry.lastUpdatedAt) > 15*time.Minute && entry.status == circuitClosed {
			continue
		}
		total++
		switch entry.status {
		case circuitOpen:
			if !entry.openedAt.IsZero() && now.Sub(entry.openedAt) >= cooldown {
				halfOpen++
			} else {
				open++
			}
		case circuitHalfOpen:
			halfOpen++
		}
	}
	return total, open, halfOpen, h.ejectionsTotal, h.recoveriesTotal
}

func (h *RouteHistory) rank(r domain.RouteDecision, plan []domain.ResolvedRouteTarget, now time.Time) ([]domain.ResolvedRouteTarget, map[targetKey]*domain.Selection) {
	if h != nil {
		h.mu.Lock()
		defer h.mu.Unlock()
	}
	scores := map[targetKey]*domain.Selection{}
	var eligible []domain.ResolvedRouteTarget
	currency := ""
	comparable := true
	cooldown := defaultCircuitCooldown
	if h != nil {
		cooldown = h.cooldownLocked()
	}
	for _, t := range plan {
		k := historyKey(r, t)
		p := t.Pricing
		m := &domain.Selection{Currency: p.Currency, Cost: float64(p.InputProviderMicrosPerMillion)/1e6 + float64(p.OutputProviderMicrosPerMillion)/1e6}
		scores[k] = m
		var sum time.Duration
		var last time.Time
		if h != nil {
			for _, s := range h.samples[k] {
				if now.Sub(s.at) > 5*time.Minute {
					continue
				}
				last = s.at
				m.Samples++
				if s.failed {
					m.Failures++
				} else {
					sum += s.duration
				}
			}
		}
		if ok := m.Samples - m.Failures; ok > 0 {
			m.MeanMs = float64(sum) / float64(time.Millisecond) / float64(ok)
		}
		if m.Failures > 0 && now.Sub(last) < cooldown && (m.Failures == m.Samples || m.Failures*2 >= m.Samples && m.Samples >= 4) {
			m.Excluded = true
			continue
		}
		if currency == "" {
			currency = p.Currency
		}
		if currency != p.Currency || p.Validate() != nil {
			comparable = false
		}
		eligible = append(eligible, t)
	}
	sort.SliceStable(eligible, func(i, j int) bool {
		a, b := scores[historyKey(r, eligible[i])], scores[historyKey(r, eligible[j])]
		if r.RoutingPolicy.Strategy == domain.RoutingStrategyCost {
			return comparable && a.Cost < b.Cost
		}
		// Sample a cold target once. A failed-only target is retried after cooldown.
		if a.Samples == a.Failures || b.Samples == b.Failures {
			return a.Samples == a.Failures && b.Samples != b.Failures
		}
		return a.MeanMs < b.MeanMs
	})
	for i, t := range eligible {
		m := scores[historyKey(r, t)]
		m.Rank = i + 1
		m.Mixed = r.RoutingPolicy.Strategy == domain.RoutingStrategyCost && !comparable
	}
	return eligible, scores
}
