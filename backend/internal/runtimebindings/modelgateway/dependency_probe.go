package modelgateway

import (
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/url"
)

// Use the same validated origin, pinned transport and redirect policy as the
// operation. No customer data, inference, settlement or secret use is involved.
func probeService(ctx context.Context, client *http.Client, endpoint *url.URL, contract string) bool {
	target := endpoint.JoinPath("ready")
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, target.String(), nil)
	if err != nil {
		return false
	}
	res, err := client.Do(req)
	if err != nil {
		return false
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		return false
	}
	var result struct{ Status, Contract string }
	data, err := io.ReadAll(io.LimitReader(res.Body, 4097))
	return err == nil && len(data) <= 4096 && json.Unmarshal(data, &result) == nil && result.Status == "ready" && result.Contract == contract
}
func (client *SecretClient) ProbeReady(ctx context.Context) bool {
	return probeService(ctx, client.client, client.endpoint, "praxis-secret-v2")
}
func (client *UsageClient) ProbeReady(ctx context.Context) bool {
	return probeService(ctx, client.client, client.endpoint, "praxis-llm-usage-health-v1")
}
