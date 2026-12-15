# Model Gateway management visual contract

The Model Gateway management module is an enterprise configuration and catalog work area mounted inside the Praxis Console shell. It owns no sidebar or top bar.

## Surface & visual tokens

- Neutral canvas and thin borders (`--pm-panel: #ffffff`, `--pm-soft: #f7f7f8`, `--pm-line: #e4e4e7`, `--pm-ink: #18181b`, `--pm-muted: #6b7280`).
- Brand accent (`--pm-brand: #3157a4`, `--pm-brand-soft: #edf3ff`) is reserved for focus rings, security boundary accents, and active highlights; primary actions use solid ink (`--pm-ink`) and destructive confirmations use `--pm-danger: #b42318`.
- Status badges pair labeled text with semantic tones (`--pm-success`, `--pm-warning`, `--pm-danger`, neutral) and never communicate state by color alone.

## Typography & layout

- Sans-serif system stack (`Inter`, `ui-sans-serif`, `system-ui`) at a `14px` body base with minimum `12px` metadata, eyebrow, table header, and badge text.
- Tabular numerals (`font-variant-numeric: tabular-nums`) for KPI summary metrics and integer pricing/limit figures; monospace (`pm-code`) for route keys, revisions, model IDs, and upstream hosts.
- Four focused work areas (`/models/catalog`, `/models/connections`, `/models/pricing`, `/models/routes`), each following one `Page Header + Security Boundary + Summary Strip + Toolbar + TanStack Table + Right Drawer` structure.

## Primitives & interaction states

- Shared themed controls live under `src/components/ui/` using Radix UI (`Dialog`, `AlertDialog`, `Select`) and TanStack Table; no raw native `<select>` or `<option>` controls appear in business views.
- Publish flows use transactional `Dialog` modals; resource inspection uses a right-hand `Drawer`; irreversible `Revoke`, `Retire`, and `Disable` mutations require a danger `AlertDialog` with `If-Match` revision binding.
- Browser forms submit only Secret/Grant references—never provider credentials or tokens—and cover loading, empty, field validation, forbidden/cross-tenant denial, conflict (`409`/`412`), rate-limited (`429`), service-unavailable, and mutation recovery states across `en-US`, `zh-CN`, and `ja-JP`.

The detailed product, interaction, security, accessibility, and state contract is in `docs/ui-design/model-management.md`.

## Task layout

Place the route or connection version beside the linked object name. Catalog, connection, pricing and route searches operate on the loaded page. Use its actual status vocabulary and keep the technical explanation in contextual help. Group publication fields by connection, authorization, provider cost, credits or execution limits. Keep monetary units visible and present narrow tables as labeled records.
