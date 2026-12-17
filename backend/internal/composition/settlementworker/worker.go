package settlementworker

import (
	"context"
	"errors"
	"log/slog"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"github.com/domainry/praxis-llm-gateway/internal/observability"
	handlers "github.com/domainry/praxis-llm-gateway/internal/handlers/modelgateway"
)

type Config struct {
	Dispatch     handlers.SettlementDispatchConfig
	PollInterval time.Duration
	ErrorBackoff time.Duration
}

func (config Config) Validate() error {
	if handlers.ValidateSettlementDispatchConfig(config.Dispatch) != nil || config.PollInterval <= 0 || config.PollInterval > time.Minute ||
		config.ErrorBackoff < config.PollInterval || config.ErrorBackoff > 5*time.Minute {
		return domain.ErrInvalidRequest
	}
	return nil
}

type Worker struct {
	dispatch dispatchFunction
	wait     waitFunction
	config   Config
}

type dispatchFunction func(context.Context) (handlers.SettlementDispatchResult, error)

type waitFunction func(context.Context, time.Duration) error

type settlementQueue interface {
	ClaimSettlements(context.Context, string, time.Time, time.Duration, int) ([]domain.SettlementEnvelope, error)
	MarkSettlementSettled(context.Context, string, string, string, time.Time) error
	MarkSettlementRetry(context.Context, string, string, string, string, time.Time, time.Time) error
	MarkSettlementFailed(context.Context, string, string, string, string, time.Time) error
}

type usageSettler interface {
	Settle(context.Context, domain.SettlementEvidence) error
}

type timeSource interface {
	Now() time.Time
}

type settlementOperations struct {
	queue   settlementQueue
	settler usageSettler
	clock   timeSource
}

func New(
	queue settlementQueue,
	settler usageSettler,
	clock timeSource,
	config Config,
) (*Worker, error) {
	if queue == nil || settler == nil || clock == nil || config.Validate() != nil {
		return nil, domain.ErrInvalidRequest
	}
	operations := settlementOperations{queue: queue, settler: settler, clock: clock}
	return &Worker{
		dispatch: func(ctx context.Context) (handlers.SettlementDispatchResult, error) {
			return handlers.DispatchSettlements(ctx, operations, config.Dispatch)
		},
		wait:   waitFor,
		config: config,
	}, nil
}

func (operations settlementOperations) ClaimSettlements(
	ctx context.Context,
	workerID string,
	now time.Time,
	lease time.Duration,
	limit int,
) ([]domain.SettlementEnvelope, error) {
	return operations.queue.ClaimSettlements(ctx, workerID, now, lease, limit)
}

func (operations settlementOperations) MarkSettlementSettled(
	ctx context.Context,
	tenantID, requestID, workerID string,
	now time.Time,
) error {
	return operations.queue.MarkSettlementSettled(ctx, tenantID, requestID, workerID, now)
}

func (operations settlementOperations) MarkSettlementRetry(
	ctx context.Context,
	tenantID, requestID, workerID, errorClass string,
	availableAt, now time.Time,
) error {
	return operations.queue.MarkSettlementRetry(ctx, tenantID, requestID, workerID, errorClass, availableAt, now)
}

func (operations settlementOperations) MarkSettlementFailed(
	ctx context.Context,
	tenantID, requestID, workerID, errorClass string,
	now time.Time,
) error {
	return operations.queue.MarkSettlementFailed(ctx, tenantID, requestID, workerID, errorClass, now)
}

func (operations settlementOperations) Settle(ctx context.Context, evidence domain.SettlementEvidence) error {
	return operations.settler.Settle(ctx, evidence)
}

func (operations settlementOperations) Now() time.Time {
	return operations.clock.Now()
}

func (worker *Worker) Run(ctx context.Context) error {
	if worker == nil || ctx == nil || worker.dispatch == nil || worker.wait == nil || worker.config.Validate() != nil {
		return domain.ErrInvalidRequest
	}
	for {
		if ctx.Err() != nil {
			return nil
		}
		dispatchStart := time.Now()
		result, err := worker.dispatch(ctx)
		if ctx.Err() != nil {
			return nil
		}
		delay := worker.config.PollInterval
		if err != nil {
			observability.LogBizEvent(ctx, nil, slog.LevelError, "praxis-llm-gateway", "llm.settlement.dispatch_failed", map[string]any{
				"stage":       "dispatch",
				"batch_limit": worker.config.Dispatch.Limit,
				"claimed":     result.Claimed,
				"error_code":  err.Error(),
				"duration_ms": time.Since(dispatchStart).Milliseconds(),
				"backoff_ms":  worker.config.ErrorBackoff.Milliseconds(),
				"retryable":   true,
			})
			delay = worker.config.ErrorBackoff
		} else {
			if result.Failed > 0 || result.Retried > 0 {
				observability.LogBizEvent(ctx, nil, slog.LevelWarn, "praxis-llm-gateway", "llm.settlement.batch_partial_failure", map[string]any{
					"stage":       "settle",
					"claimed":     result.Claimed,
					"settled":     result.Settled,
					"retried":     result.Retried,
					"failed":      result.Failed,
					"duration_ms": time.Since(dispatchStart).Milliseconds(),
					"retryable":   result.Retried > 0,
				})
			}
			if result.Claimed == worker.config.Dispatch.Limit {
				continue
			}
		}
		if err := worker.wait(ctx, delay); err != nil {
			if ctx.Err() != nil || errors.Is(err, context.Canceled) {
				return nil
			}
			return err
		}
	}
}

func waitFor(ctx context.Context, duration time.Duration) error {
	timer := time.NewTimer(duration)
	defer timer.Stop()
	select {
	case <-ctx.Done():
		return ctx.Err()
	case <-timer.C:
		return nil
	}
}
