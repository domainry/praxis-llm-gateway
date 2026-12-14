package gatewaymonitoring

import (
	"crypto/sha256"
	"strings"
	"sync"
	"time"

	monitoringdomain "github.com/domainry/praxis-llm-gateway/internal/domain/gatewaymonitoring"
)

const (
	maximumTenants         = 256
	maximumEventsPerTenant = 2048
)

type dependencyEvent struct {
	dependency monitoringdomain.Dependency
	tenantHash [32]byte
	occurredAt time.Time
	successful bool
}

type DependencyRecorder struct {
	mu      sync.Mutex
	buckets map[[32]byte]*dependencyBucket
}

type dependencyBucket struct {
	lastSeen time.Time
	events   []dependencyEvent
}

func NewDependencyRecorder() *DependencyRecorder {
	return &DependencyRecorder{buckets: make(map[[32]byte]*dependencyBucket, maximumTenants)}
}

func (recorder *DependencyRecorder) Record(dependency monitoringdomain.Dependency, tenantID string, successful bool, occurredAt time.Time) {
	tenantID = strings.TrimSpace(tenantID)
	if recorder == nil || !dependency.Valid() || tenantID == "" || occurredAt.IsZero() {
		return
	}
	tenantHash := tenantDigest(tenantID)
	event := dependencyEvent{dependency: dependency, tenantHash: tenantHash, occurredAt: occurredAt.UTC(), successful: successful}
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	bucket := recorder.buckets[tenantHash]
	if bucket == nil {
		if len(recorder.buckets) == maximumTenants {
			recorder.evictOldestTenant()
		}
		bucket = &dependencyBucket{events: make([]dependencyEvent, 0, maximumEventsPerTenant)}
		recorder.buckets[tenantHash] = bucket
	}
	bucket.lastSeen = event.occurredAt
	if len(bucket.events) == maximumEventsPerTenant {
		copy(bucket.events, bucket.events[1:])
		bucket.events[len(bucket.events)-1] = event
		return
	}
	bucket.events = append(bucket.events, event)
}

func (recorder *DependencyRecorder) Snapshot(tenantID string, observedAt time.Time) monitoringdomain.DependencyOutcomes {
	tenantID = strings.TrimSpace(tenantID)
	observedAt = observedAt.UTC()
	var snapshot monitoringdomain.DependencyOutcomes
	if recorder == nil || tenantID == "" || observedAt.IsZero() {
		return snapshot
	}
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	bucket := recorder.buckets[tenantDigest(tenantID)]
	if bucket == nil {
		return snapshot
	}
	recorder.pruneAndCollect(bucket, observedAt, &snapshot)
	return snapshot
}

func (recorder *DependencyRecorder) InstallationSnapshot(observedAt time.Time) monitoringdomain.DependencyOutcomes {
	observedAt = observedAt.UTC()
	var snapshot monitoringdomain.DependencyOutcomes
	if recorder == nil || observedAt.IsZero() {
		return snapshot
	}
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	for tenantHash, bucket := range recorder.buckets {
		recorder.pruneAndCollect(bucket, observedAt, &snapshot)
		if len(bucket.events) == 0 {
			delete(recorder.buckets, tenantHash)
		}
	}
	return snapshot
}

func (recorder *DependencyRecorder) pruneAndCollect(bucket *dependencyBucket, observedAt time.Time, snapshot *monitoringdomain.DependencyOutcomes) {
	cutoff := observedAt.Add(-monitoringdomain.ObservationWindow)
	retained := bucket.events[:0]
	for _, event := range bucket.events {
		if event.occurredAt.Before(cutoff) {
			continue
		}
		retained = append(retained, event)
		if event.occurredAt.After(observedAt) {
			continue
		}
		outcome := &snapshot.Usage
		if event.dependency == monitoringdomain.DependencySecret {
			outcome = &snapshot.Secret
		}
		outcome.Total++
		if event.successful {
			outcome.Good++
		} else {
			outcome.Bad++
		}
	}
	bucket.events = retained
}

func (recorder *DependencyRecorder) evictOldestTenant() {
	var oldestHash [32]byte
	var oldestTime time.Time
	found := false
	for tenantHash, bucket := range recorder.buckets {
		if !found || bucket.lastSeen.Before(oldestTime) {
			oldestHash, oldestTime, found = tenantHash, bucket.lastSeen, true
		}
	}
	if found {
		delete(recorder.buckets, oldestHash)
	}
}

func tenantDigest(tenantID string) [32]byte {
	return sha256.Sum256([]byte("praxis-gateway-monitoring-tenant-v1\x00" + tenantID))
}
