package netpolicy

import (
	"errors"
	"net"
	"net/netip"
	"net/url"
	"os"
	"strconv"
	"strings"
)

var (
	ErrForbiddenDestination = errors.New("destination is not allowed")
)

func allowAllPrivateUpstreams() bool {
	return strings.EqualFold(strings.TrimSpace(os.Getenv("PRAXIS_MODEL_ALLOW_PRIVATE_UPSTREAMS")), "true")
}

func allowedPrivateHostsList() []string {
	raw := strings.TrimSpace(os.Getenv("PRAXIS_MODEL_ALLOWED_PRIVATE_HOSTS"))
	if raw == "" {
		return nil
	}
	parts := strings.Split(raw, ",")
	out := make([]string, 0, len(parts))
	for _, part := range parts {
		if trimmed := strings.ToLower(strings.TrimSpace(part)); trimmed != "" {
			out = append(out, trimmed)
		}
	}
	return out
}

func isAllowedPrivateHost(host string) bool {
	if allowAllPrivateUpstreams() {
		return true
	}
	host = strings.ToLower(strings.TrimSuffix(strings.TrimSpace(host), "."))
	ip, ipErr := netip.ParseAddr(host)
	for _, entry := range allowedPrivateHostsList() {
		if entry == host {
			return true
		}
		if ipErr == nil {
			if prefix, err := netip.ParsePrefix(entry); err == nil && prefix.Contains(ip.Unmap()) {
				return true
			}
			if addr, err := netip.ParseAddr(entry); err == nil && addr.Unmap() == ip.Unmap() {
				return true
			}
		}
	}
	return false
}

func isAllowedPrivateAddr(address netip.Addr) bool {
	if allowAllPrivateUpstreams() {
		return true
	}
	unmapped := address.Unmap()
	for _, entry := range allowedPrivateHostsList() {
		if prefix, err := netip.ParsePrefix(entry); err == nil && prefix.Contains(unmapped) {
			return true
		}
		if addr, err := netip.ParseAddr(entry); err == nil && addr.Unmap() == unmapped {
			return true
		}
	}
	return false
}

func validBasePath(p string) bool {
	if p == "" || p == "/" {
		return true
	}
	if !strings.HasPrefix(p, "/") || strings.Contains(p, "..") || strings.ContainsAny(p, " \t\r\n?\\#") {
		return false
	}
	return len(p) <= 128
}

var forbiddenPrefixes = []netip.Prefix{
	netip.MustParsePrefix("0.0.0.0/8"),
	netip.MustParsePrefix("10.0.0.0/8"),
	netip.MustParsePrefix("100.64.0.0/10"),
	netip.MustParsePrefix("127.0.0.0/8"),
	netip.MustParsePrefix("168.63.129.16/32"),
	netip.MustParsePrefix("169.254.0.0/16"),
	netip.MustParsePrefix("172.16.0.0/12"),
	netip.MustParsePrefix("192.0.0.0/24"),
	netip.MustParsePrefix("192.0.2.0/24"),
	netip.MustParsePrefix("192.168.0.0/16"),
	netip.MustParsePrefix("198.18.0.0/15"),
	netip.MustParsePrefix("198.51.100.0/24"),
	netip.MustParsePrefix("203.0.113.0/24"),
	netip.MustParsePrefix("224.0.0.0/4"),
	netip.MustParsePrefix("240.0.0.0/4"),
	netip.MustParsePrefix("::/128"),
	netip.MustParsePrefix("::1/128"),
	netip.MustParsePrefix("64:ff9b::/96"),
	netip.MustParsePrefix("64:ff9b:1::/48"),
	netip.MustParsePrefix("100::/64"),
	netip.MustParsePrefix("2001::/23"),
	netip.MustParsePrefix("2001:db8::/32"),
	netip.MustParsePrefix("2002::/16"),
	netip.MustParsePrefix("fc00::/7"),
	netip.MustParsePrefix("fe80::/10"),
	netip.MustParsePrefix("ff00::/8"),
}

func ParseHTTPSOrigin(raw string) (*url.URL, error) {
	parsed, err := url.Parse(strings.TrimSpace(raw))
	if err != nil || parsed.Host == "" || parsed.User != nil || parsed.RawQuery != "" || parsed.Fragment != "" || parsed.RawPath != "" {
		return nil, ErrForbiddenDestination
	}
	host := strings.TrimSuffix(strings.ToLower(parsed.Hostname()), ".")
	privateAllowed := isAllowedPrivateHost(host)
	if parsed.Scheme != "https" && !(privateAllowed && parsed.Scheme == "http") {
		return nil, ErrForbiddenDestination
	}
	if parsed.Path != "" && parsed.Path != "/" {
		if !privateAllowed || !validBasePath(parsed.Path) {
			return nil, ErrForbiddenDestination
		}
	}
	if !validHostname(host) || (!privateAllowed && strings.EqualFold(host, "localhost")) {
		return nil, ErrForbiddenDestination
	}
	port := parsed.Port()
	if port != "" {
		if !privateAllowed && port != "443" {
			return nil, ErrForbiddenDestination
		}
		if p, pErr := strconv.Atoi(port); pErr != nil || p < 1 || p > 65535 {
			return nil, ErrForbiddenDestination
		}
	} else if parsed.Scheme == "https" {
		port = "443"
	} else {
		port = "80"
	}
	if address := net.ParseIP(host); address != nil && !AllowedIP(address) {
		return nil, ErrForbiddenDestination
	}
	parsed.Host = net.JoinHostPort(host, port)
	if parsed.Path == "/" {
		parsed.Path = ""
	} else {
		parsed.Path = strings.TrimRight(parsed.Path, "/")
	}
	return parsed, nil
}

func AllowedIP(value net.IP) bool {
	address, ok := netip.AddrFromSlice(value)
	if !ok {
		return false
	}
	return AllowedAddr(address)
}

func AllowedAddr(address netip.Addr) bool {
	address = address.Unmap()
	if isAllowedPrivateAddr(address) {
		return true
	}
	if !address.IsGlobalUnicast() {
		return false
	}
	for _, prefix := range forbiddenPrefixes {
		if prefix.Contains(address) {
			return false
		}
	}
	return true
}

func validHostname(host string) bool {
	if host == "" || len(host) > 253 {
		return false
	}
	if address := net.ParseIP(host); address != nil {
		return true
	}
	for _, label := range strings.Split(host, ".") {
		if label == "" || len(label) > 63 || label[0] == '-' || label[len(label)-1] == '-' {
			return false
		}
		for _, character := range label {
			if character >= 'a' && character <= 'z' || character >= '0' && character <= '9' || character == '-' {
				continue
			}
			return false
		}
	}
	return true
}
