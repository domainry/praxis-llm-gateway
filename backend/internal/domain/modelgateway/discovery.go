package modelgateway

// ModelDiscovery describes a single read-only request. The key is never persisted.
type ModelDiscovery struct {
	Provider       string `json:"provider"`
	Upstream       string `json:"upstream"`
	AuthScheme     string `json:"auth_scheme"`
	AuthHeaderName string `json:"auth_header_name,omitempty"`
	Key            string `json:"api_key"`
	Cursor         string `json:"cursor,omitempty"`
}

type ModelPage struct {
	Models []string `json:"models"`
	Next   string   `json:"next,omitempty"`
}
