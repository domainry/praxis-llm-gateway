package gatewaymonitoring

import (
	"context"
	"errors"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

type usageStub struct {
	admission domain.UsageAdmission
	admitErr  error
	settleErr error
}

func (stub usageStub) Admit(context.Context, domain.AdmissionRequest) (domain.UsageAdmission, error) {
	return stub.admission, stub.admitErr
}

func (stub usageStub) Settle(context.Context, domain.SettlementEvidence) error {
	return stub.settleErr
}

type secretStub struct {
	value *domain.SecretValue
	err   error
}

func (stub secretStub) Use(context.Context, domain.SecretUseRequest) (*domain.SecretValue, error) {
	return stub.value, stub.err
}

func TestDependencyObserversRecordOnlySuccessOrFailure(t *testing.T) {
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	recorder := NewDependencyRecorder()
	usage, err := ObserveUsage(usageStub{
		admission: domain.UsageAdmission{RequestID: "request-a", Allowed: true, Reason: "allowed", AdmissionDigest: string(make([]byte, 64))},
		settleErr: errors.New("sensitive upstream text"),
	}, recorder)
	if err != nil {
		t.Fatal(err)
	}
	usage.now = func() time.Time { return now }
	_, _ = usage.Admit(t.Context(), domain.AdmissionRequest{RequestID: "request-a", TenantID: "tenant-a"})
	_ = usage.Settle(t.Context(), domain.SettlementEvidence{TenantID: "tenant-a"})
	secret, err := ObserveSecret(secretStub{err: errors.New("secret identifier and token")}, recorder)
	if err != nil {
		t.Fatal(err)
	}
	secret.now = func() time.Time { return now }
	_, _ = secret.Use(t.Context(), domain.SecretUseRequest{TenantID: "tenant-a"})
	snapshot := recorder.Snapshot("tenant-a", now)
	if snapshot.Usage.Total != 2 || snapshot.Usage.Good != 0 || snapshot.Usage.Bad != 2 || snapshot.Secret.Total != 1 || snapshot.Secret.Bad != 1 {
		t.Fatalf("unexpected dependency outcomes: %#v", snapshot)
	}
}
