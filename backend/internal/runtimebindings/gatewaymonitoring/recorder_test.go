package gatewaymonitoring

import (
	"crypto/sha256"
	"testing"
	"time"

	monitoringdomain "github.com/domainry/praxis-llm-gateway/internal/domain/gatewaymonitoring"
)

func TestDependencyRecorderBoundsAndKeepsOnlyClosedOutcomes(t *testing.T) {
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	recorder := NewDependencyRecorder()
	for index := 0; index < maximumEventsPerTenant+1; index++ {
		recorder.Record(monitoringdomain.DependencyUsage, "tenant-a", true, now)
	}
	recorder.Record(monitoringdomain.DependencySecret, "tenant-a", false, now)
	bucket := recorder.buckets[tenantDigest("tenant-a")]
	if bucket == nil || len(bucket.events) != maximumEventsPerTenant {
		t.Fatalf("bucket = %#v, want %d events", bucket, maximumEventsPerTenant)
	}
	snapshot := recorder.Snapshot("tenant-a", now)
	if snapshot.Usage.Total != maximumEventsPerTenant-1 || snapshot.Usage.Bad != 0 || snapshot.Secret.Total != 1 || snapshot.Secret.Bad != 1 {
		t.Fatalf("unexpected dependency snapshot: %#v", snapshot)
	}
}

func TestDependencyRecorderDropsExpiredAndIgnoresFutureEvents(t *testing.T) {
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	recorder := NewDependencyRecorder()
	recorder.Record(monitoringdomain.DependencyUsage, "tenant-a", true, now.Add(-monitoringdomain.ObservationWindow-time.Second))
	recorder.Record(monitoringdomain.DependencyUsage, "tenant-a", true, now.Add(time.Second))
	if snapshot := recorder.Snapshot("tenant-a", now); snapshot.Usage.Total != 0 {
		t.Fatalf("usage total = %d, want 0", snapshot.Usage.Total)
	}
}

func TestDependencyRecorderNeverCrossesTenantScope(t *testing.T) {
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	recorder := NewDependencyRecorder()
	recorder.Record(monitoringdomain.DependencyUsage, "tenant-a", true, now)
	recorder.Record(monitoringdomain.DependencyUsage, "tenant-b", false, now)
	snapshot := recorder.Snapshot("tenant-a", now)
	if snapshot.Usage.Total != 1 || snapshot.Usage.Good != 1 || snapshot.Usage.Bad != 0 {
		t.Fatalf("tenant-a outcomes contain tenant-b facts: %#v", snapshot)
	}
	for _, bucket := range recorder.buckets {
		for _, event := range bucket.events {
			if event.tenantHash == sha256.Sum256([]byte("tenant-a")) || event.tenantHash == [32]byte{} {
				t.Fatal("tenant event did not use the domain-separated digest")
			}
		}
	}
	installation := recorder.InstallationSnapshot(now)
	if installation.Usage.Total != 2 || installation.Usage.Good != 1 || installation.Usage.Bad != 1 {
		t.Fatalf("installation outcome did not aggregate bounded tenant buckets: %#v", installation)
	}
}

func TestDependencyRecorderKeepsTenantBucketsIndependent(t *testing.T) {
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	recorder := NewDependencyRecorder()
	for index := 0; index < maximumEventsPerTenant+10; index++ {
		recorder.Record(monitoringdomain.DependencyUsage, "tenant-a", true, now)
	}
	recorder.Record(monitoringdomain.DependencyUsage, "tenant-b", false, now)
	snapshot := recorder.Snapshot("tenant-b", now)
	if snapshot.Usage.Total != 1 || snapshot.Usage.Bad != 1 {
		t.Fatalf("tenant-b facts were evicted by tenant-a traffic: %#v", snapshot)
	}
	for tenantHash, bucket := range recorder.buckets {
		if tenantHash == [32]byte{} || len(bucket.events) > maximumEventsPerTenant {
			t.Fatal("tenant event did not use the domain-separated digest")
		}
	}
}
