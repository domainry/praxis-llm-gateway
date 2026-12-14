package modelgateway

import (
	"context"
	"errors"
	"strings"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

type DispatchSettlementsCapabilities interface {
	ClaimSettlements(context.Context, string, time.Time, time.Duration, int) ([]domain.SettlementEnvelope, error)
	MarkSettlementSettled(context.Context, string, string, string, time.Time) error
	MarkSettlementRetry(context.Context, string, string, string, string, time.Time, time.Time) error
	MarkSettlementFailed(context.Context, string, string, string, string, time.Time) error
	Settle(context.Context, domain.SettlementEvidence) error
	Now() time.Time
}

type SettlementErrorCapabilities interface {
	Error() string
	SettlementErrorClass() string
	Retryable() bool
}

type SettlementDispatchConfig = domain.SettlementDispatchConfig

type SettlementDispatchResult struct {
	Claimed int
	Settled int
	Retried int
	Failed  int
}

func ValidateSettlementDispatchConfig(config SettlementDispatchConfig) error {
	return config.Validate()
}

func DispatchSettlements(
	ctx context.Context,
	capabilities DispatchSettlementsCapabilities,
	config SettlementDispatchConfig,
) (SettlementDispatchResult, error) {
	if ctx == nil || capabilities == nil || ValidateSettlementDispatchConfig(config) != nil {
		return SettlementDispatchResult{}, domain.ErrInvalidRequest
	}
	now := capabilities.Now().UTC()
	if now.IsZero() {
		return SettlementDispatchResult{}, domain.ErrInvalidRequest
	}
	envelopes, err := capabilities.ClaimSettlements(ctx, config.WorkerID, now, config.Lease, config.Limit)
	if err != nil {
		return SettlementDispatchResult{}, err
	}
	result := SettlementDispatchResult{Claimed: len(envelopes)}
	for _, envelope := range envelopes {
		evidence, evidenceErr := envelope.Evidence()
		if evidenceErr != nil {
			if err := capabilities.MarkSettlementFailed(ctx, envelope.Attempt.TenantID, envelope.Attempt.RequestID, config.WorkerID, "invalid_settlement_envelope", now); err != nil {
				return result, err
			}
			result.Failed++
			continue
		}
		settleErr := capabilities.Settle(ctx, evidence)
		if settleErr == nil {
			if err := capabilities.MarkSettlementSettled(ctx, evidence.TenantID, evidence.RequestID, config.WorkerID, now); err != nil {
				return result, err
			}
			result.Settled++
			continue
		}
		errorClass, retryable := classifySettlementError(settleErr)
		if retryable {
			availableAt := now.Add(retryDelay(config, envelope.DeliveryAttempt))
			if err := capabilities.MarkSettlementRetry(ctx, evidence.TenantID, evidence.RequestID, config.WorkerID, errorClass, availableAt, now); err != nil {
				return result, err
			}
			result.Retried++
			continue
		}
		if err := capabilities.MarkSettlementFailed(ctx, evidence.TenantID, evidence.RequestID, config.WorkerID, errorClass, now); err != nil {
			return result, err
		}
		result.Failed++
	}
	return result, nil
}

func classifySettlementError(err error) (string, bool) {
	var classified SettlementErrorCapabilities
	if !errors.As(err, &classified) {
		return "usage_unavailable", true
	}
	errorClass := strings.TrimSpace(classified.SettlementErrorClass())
	if !stableErrorClass(errorClass) {
		errorClass = "usage_unavailable"
	}
	return errorClass, classified.Retryable()
}

func stableErrorClass(value string) bool {
	return domain.SettlementErrorClass(value).IsValid()
}

func retryDelay(config SettlementDispatchConfig, attempt int64) time.Duration {
	shift := attempt - 1
	if shift < 0 {
		shift = 0
	}
	if shift > 10 {
		shift = 10
	}
	delay := config.RetryBase * time.Duration(1<<shift)
	if delay > config.MaxRetryDelay {
		return config.MaxRetryDelay
	}
	return delay
}
