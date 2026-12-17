import { Select, Textarea } from "./components/ui";
import { useState, useEffect, useRef } from "react";
import type { Choice } from "./choice";
import type { PraxisModelHost } from "./contracts";
import type { Translator } from "./i18n";
import { ApiFailure, runPlayground, type ModelRoute } from "./project-client";
import { Button, Dialog, DialogContent } from "./components/ui";

function failure(err: unknown) {
  if (!(err instanceof ApiFailure)) return "playError";
  switch (err.code.replace(/^llm_gateway\./, "")) {
    case "credential_unavailable":
      return "playCredential";
    case "context_rejected":
      return "playGuard";
    case "route_unavailable":
      return "playRoute";
    case "settlement_pending":
      return "playPending";
    case "provider_response_invalid":
    case "provider_rejected":
      return "playProvider";
    case "rate_limited":
      return "playLimit";
    case "request_conflict":
      return "playConflict";
  }
  return err.status === 403 ? "playDenied" : "playError";
}

export function Playground({
  host,
  route,
  t,
  close,
}: {
  host: PraxisModelHost;
  route: ModelRoute;
  t: Translator;
  close: () => void;
}) {
  const [choices, setChoices] = useState<Choice[]>([]);
  const [workspace, setWorkspace] = useState("");
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Awaited<ReturnType<typeof runPlayground>>>();
  const pending = useRef<AbortController | null>(null);
  const load = host.choices?.playgroundWorkspaces;
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setChoices([]);
    setWorkspace("");
    if (!load) {
      setLoading(false);
      setError(t.text("playAccess"));
      return;
    }
    load(controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return;
        const ready = items.filter((i) => i.meta?.runtimeId);
        setChoices(ready);
        setWorkspace(ready[0]?.value ?? "");
        if (!ready.length) setError(t.text("playEmpty"));
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(t.text("playAccess"));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => {
      controller.abort();
      pending.current?.abort();
    };
  }, [attempt, load, t]);
  const selected = choices.find((c) => c.value === workspace);
  const tooLong = new TextEncoder().encode(prompt).length > 8192;
  async function send() {
    if (!selected?.meta?.runtimeId || !prompt.trim() || tooLong || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setError("");
    setResult(undefined);
    try {
      const reply = await runPlayground(
        host,
        route,
        selected.value,
        selected.meta.runtimeId,
        prompt,
        controller.signal,
      );
      if (!controller.signal.aborted) setResult(reply);
    } catch (err) {
      if (!controller.signal.aborted) setError(t.text(failure(err)));
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !busy) close();
      }}
    >
      <DialogContent
        title="Playground"
        description={route.routeKey + " · " + route.routeRevision + " · " + route.protocol}
        closeLabel={t.text("close")}
      >
        <div className="pm-form">
          <p>{t.text("playCost", { limit: Math.min(512, route.maxOutputTokens) })}</p>
          {loading ? (
            <p role="status">{t.text("batchBusy")}</p>
          ) : choices.length ? (
            <label className="pm-field">
              {t.text("playWorkspace")}
              <Select
                disabled={busy}
                value={workspace}
                onChange={(e) => {
                  setWorkspace(e.target.value);
                  setResult(undefined);
                  setError("");
                }}
              >
                {choices.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </label>
          ) : (
            load && <Button onClick={() => setAttempt(attempt + 1)}>{t.text("retry")}</Button>
          )}
          <label className="pm-field">
            Prompt
            <Textarea
              rows={5}
              value={prompt}
              disabled={busy}
              autoComplete="off"
              onChange={(e) => {
                setPrompt(e.target.value);
                setResult(undefined);
                if (selected) setError("");
              }}
            />
          </label>
          {(error || tooLong) && (
            <p className="pm-form-error" role="alert">
              {tooLong ? t.text("playLength") : error}
            </p>
          )}
          {result && (
            <section role="status">
              <p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{result.reply}</p>
              <p>
                {result.ms} ms · {t.text("playTokens", result)}
              </p>
              <small style={{ overflowWrap: "anywhere" }}>{result.id}</small>
            </section>
          )}
          <div className="pm-form-actions">
            <Button variant="ghost" disabled={busy} onClick={close}>
              {t.text("close")}
            </Button>
            <Button
              variant="primary"
              disabled={!selected || busy || !prompt.trim() || tooLong}
              onClick={() => void send()}
            >
              {t.text(busy ? "batchBusy" : "playSend")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
