package modelgateway

import (
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"sort"
	"sync"
	"time"
)

// RouteHistory is local to one gateway instance. Never retain prompts, credentials or user IDs.
type RouteHistory struct {
	mu      sync.Mutex
	samples map[targetKey][]observation
}
type targetKey [6]string
type observation struct {
	at       time.Time
	failed   bool
	duration time.Duration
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
	if h == nil || !r.RoutingPolicy.Adaptive() {
		return
	}
	k := historyKey(r, t)
	h.mu.Lock()
	defer h.mu.Unlock()
	if h.samples == nil {
		h.samples = make(map[targetKey][]observation)
	}
	if _, ok := h.samples[k]; !ok && len(h.samples) >= 4096 {
		for key := range h.samples {
			delete(h.samples, key)
			break
		}
	}
	s := append(h.samples[k], observation{now, failed, d})
	if len(s) > 20 {
		s = s[len(s)-20:]
	}
	h.samples[k] = s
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
		if m.Failures > 0 && now.Sub(last) < 30*time.Second && (m.Failures == m.Samples || m.Failures*2 >= m.Samples && m.Samples >= 4) {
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
