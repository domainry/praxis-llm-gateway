package modelgateway

// RouteGrant maps one distinct connection revision in the published plan to its Secret grant.
type RouteGrant struct {
	ConnectionKey      string `json:"connection_key"`
	ConnectionRevision string `json:"connection_revision"`
	GrantID            string `json:"grant_id"`
}

func (route RouteDefinition) ValidateGrants() error {
	type endpoint struct{ key, revision string }
	required := map[endpoint]bool{{route.ConnectionKey, route.ConnectionRevision}: true}
	for _, v := range route.RoutingPolicy.Targets {
		required[endpoint{v.ConnectionKey, v.ConnectionRevision}] = true
	}
	for _, v := range route.RoutingPolicy.Fallbacks {
		required[endpoint{v.ConnectionKey, v.ConnectionRevision}] = true
	}
	for _, v := range route.RoutingPolicy.Overrides {
		required[endpoint{v.ConnectionKey, v.ConnectionRevision}] = true
	}
	used := map[string]bool{}
	for _, g := range route.Grants {
		key := endpoint{g.ConnectionKey, g.ConnectionRevision}
		if !required[key] || !ValidConfigurationIdentifier(g.GrantID) || used[g.GrantID] {
			return ErrConfigurationInvalid
		}
		delete(required, key)
		used[g.GrantID] = true
	}
	if len(required) != 0 {
		return ErrConfigurationInvalid
	}
	return nil
}
