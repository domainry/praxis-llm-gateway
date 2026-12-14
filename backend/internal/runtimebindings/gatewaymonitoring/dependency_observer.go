package gatewaymonitoring

import (
	"context"
	"errors"
	"time"

	monitoringdomain "github.com/domainry/praxis-llm-gateway/internal/domain/gatewaymonitoring"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

type UsageDependency interface {
	Admit(context.Context, domain.AdmissionRequest) (domain.UsageAdmission, error)
	Settle(context.Context, domain.SettlementEvidence) error
}

type SecretDependency interface {
	Use(context.Context, domain.SecretUseRequest) (*domain.SecretValue, error)
}

type UsageObserver struct {
	delegate UsageDependency
	recorder *DependencyRecorder
	now      func() time.Time
}

func ObserveUsage(delegate UsageDependency, recorder *DependencyRecorder) (*UsageObserver, error) {
	if delegate == nil || recorder == nil {
		return nil, errors.New("Usage monitoring observer dependencies are required")
	}
	return &UsageObserver{delegate: delegate, recorder: recorder, now: func() time.Time { return time.Now().UTC() }}, nil
}

func (observer *UsageObserver) Admit(ctx context.Context, request domain.AdmissionRequest) (domain.UsageAdmission, error) {
	result, err := observer.delegate.Admit(ctx, request)
	observer.recorder.Record(monitoringdomain.DependencyUsage, request.TenantID, err == nil && result.Validate(request.RequestID) == nil, observer.now())
	return result, err
}

func (observer *UsageObserver) Settle(ctx context.Context, evidence domain.SettlementEvidence) error {
	err := observer.delegate.Settle(ctx, evidence)
	observer.recorder.Record(monitoringdomain.DependencyUsage, evidence.TenantID, err == nil, observer.now())
	return err
}

type SecretObserver struct {
	delegate SecretDependency
	recorder *DependencyRecorder
	now      func() time.Time
}

func ObserveSecret(delegate SecretDependency, recorder *DependencyRecorder) (*SecretObserver, error) {
	if delegate == nil || recorder == nil {
		return nil, errors.New("Secret monitoring observer dependencies are required")
	}
	return &SecretObserver{delegate: delegate, recorder: recorder, now: func() time.Time { return time.Now().UTC() }}, nil
}

func (observer *SecretObserver) Use(ctx context.Context, request domain.SecretUseRequest) (*domain.SecretValue, error) {
	result, err := observer.delegate.Use(ctx, request)
	observer.recorder.Record(monitoringdomain.DependencySecret, request.TenantID, err == nil && result != nil, observer.now())
	return result, err
}
