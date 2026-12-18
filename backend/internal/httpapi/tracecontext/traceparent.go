package tracecontext

import (
	"context"
	"net/http"
	"strings"

	"github.com/domainry/domainry-foundation/requestcontext"
	"github.com/domainry/domainry-foundation/telemetry"
	"github.com/domainry/praxis-llm-gateway/internal/observability"
)

const gatewayHTTPTracerName = "github.com/domainry/praxis-llm-gateway/http"

func WithTraceparentMiddleware(next http.Handler) http.Handler {
	if next == nil {
		next = http.NotFoundHandler()
	}
	return http.HandlerFunc(func(response http.ResponseWriter, request *http.Request) {
		ctx := request.Context()
		if rawTraceparent, ok := singleValidTraceparent(request.Header); ok {
			inbound := http.Header{"Traceparent": []string{rawTraceparent}}
			if traceState := request.Header.Values("Tracestate"); len(traceState) > 0 {
				inbound["Tracestate"] = append([]string(nil), traceState...)
			}
			if baggage := request.Header.Values("Baggage"); len(baggage) > 0 {
				inbound["Baggage"] = append([]string(nil), baggage...)
			}
			ctx = telemetry.ExtractHTTPContext(ctx, inbound)
		}
		if _, wrapped := observability.HTTPTraceFromContext(ctx); wrapped {
			traceID := requestcontext.TraceID(ctx)
			if traceID == "" {
				traceID = newNonZeroTraceID()
			}
			ctx = requestcontext.WithRequestID(ctx, traceID)
			response.Header().Set(telemetry.RequestIDHeader, traceID)
			next.ServeHTTP(response, request.WithContext(ctx))
			return
		}
		ctx, span := telemetry.StartHTTPServerSpan(ctx, nil, gatewayHTTPTracerName, "HTTP "+request.Method, request.Method)
		defer span.End()

		traceID := requestcontext.TraceID(ctx)
		if traceID == "" {
			traceID = newNonZeroTraceID()
		}
		ctx = requestcontext.WithRequestID(ctx, traceID)
		response.Header().Set(telemetry.RequestIDHeader, traceID)
		next.ServeHTTP(response, request.WithContext(ctx))
	})
}

func ActiveTraceID(ctx context.Context) string {
	return requestcontext.NormalizeTraceID(requestcontext.RequestID(ctx))
}

func singleValidTraceparent(header http.Header) (string, bool) {
	if header == nil {
		return "", false
	}
	values := header.Values("traceparent")
	if len(values) != 1 {
		return "", false
	}
	candidate := strings.TrimSpace(values[0])
	if !validW3CTraceparent(candidate) {
		return "", false
	}
	return candidate, true
}

func validW3CTraceparent(value string) bool {
	if value == "" || len(value) > 256 || strings.ContainsAny(value, "\r\n") {
		return false
	}
	parts := strings.Split(value, "-")
	if len(parts) < 4 {
		return false
	}
	version, traceID, parentID, flags := parts[0], parts[1], parts[2], parts[3]
	if !isLowerHex(version, 2) || version == "ff" {
		return false
	}
	if version == "00" && len(parts) != 4 {
		return false
	}
	if !isLowerHex(traceID, 32) || isAllZeroHex(traceID) {
		return false
	}
	if !isLowerHex(parentID, 16) || isAllZeroHex(parentID) {
		return false
	}
	return isLowerHex(flags, 2)
}

func isLowerHex(value string, length int) bool {
	if len(value) != length {
		return false
	}
	for index := 0; index < len(value); index++ {
		ch := value[index]
		if (ch >= '0' && ch <= '9') || (ch >= 'a' && ch <= 'f') {
			continue
		}
		return false
	}
	return true
}

func isAllZeroHex(value string) bool {
	for index := 0; index < len(value); index++ {
		if value[index] != '0' {
			return false
		}
	}
	return true
}

func newNonZeroTraceID() string {
	for {
		if candidate := requestcontext.NormalizeTraceID(requestcontext.NewRequestID()); candidate != "" {
			return candidate
		}
	}
}
