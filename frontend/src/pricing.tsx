import type { Translator } from "./i18n";
import { useState } from "react";
import { Select } from "./components/ui";

export const checkedOn = "2026-12-16";
type Condition = "standard" | "cache5" | "cache60" | "storage" | "peak" | "offpeak";
export type PricePreset = {
  model: string;
  provider: string;
  condition: Condition;
  source: string;
  currency: "USD";
  // Input, output, cache read and cache write in USD per million tokens.
  rates: [string, string, string, string];
};
const claude = "https://platform.claude.com/docs/en/about-claude/pricing";
const deepseek = "https://api-docs.deepseek.com/quick_start/pricing";
export const pricePresets: PricePreset[] = [
  {
    provider: "openai",
    model: "gpt-5.4",
    source: "https://developers.openai.com/api/docs/models/gpt-5.4",
    condition: "standard",
    currency: "USD",
    rates: ["2.5", "15", "0.25", "0"],
  },
  {
    provider: "openai",
    model: "gpt-4.1",
    source: "https://developers.openai.com/api/docs/models/gpt-4.1",
    condition: "standard",
    currency: "USD",
    rates: ["2", "8", "0.5", "0"],
  },
  {
    provider: "openai",
    model: "gpt-4o",
    source: "https://developers.openai.com/api/docs/models/gpt-4o",
    condition: "standard",
    currency: "USD",
    rates: ["2.5", "10", "1.25", "0"],
  },
  {
    provider: "anthropic",
    model: "claude-sonnet-4-6",
    source: claude,
    condition: "cache5",
    currency: "USD",
    rates: ["3", "15", "0.3", "3.75"],
  },
  {
    provider: "anthropic",
    model: "claude-sonnet-4-6",
    source: claude,
    condition: "cache60",
    currency: "USD",
    rates: ["3", "15", "0.3", "6"],
  },
  {
    provider: "google",
    model: "gemini-3.5-flash-lite",
    source: "https://ai.google.dev/gemini-api/docs/pricing#gemini-3.5-flash-lite",
    condition: "storage",
    currency: "USD",
    rates: ["0.3", "2.5", "0.03", "0"],
  },
  {
    provider: "deepseek",
    model: "deepseek-flash",
    source: deepseek,
    condition: "peak",
    currency: "USD",
    rates: ["0.3", "1.2", "0.006", "0"],
  },
  {
    provider: "deepseek",
    model: "deepseek-flash",
    source: deepseek,
    condition: "offpeak",
    currency: "USD",
    rates: ["0.15", "0.6", "0.003", "0"],
  },
];

export function toMicros(text: string) {
  if (!/^\d+(\.\d{1,6})?$/.test(text)) return NaN;
  const [whole, fraction = ""] = text.split(".");
  const micros = Number(whole + fraction.padEnd(6, "0"));
  return Number.isSafeInteger(micros) ? micros : NaN;
}

export function providerRates(rates: string[]) {
  const [input = NaN, output = NaN, read = NaN, write = NaN] = rates.map(toMicros);
  return {
    inputProviderMicrosPerMillion: input,
    outputProviderMicrosPerMillion: output,
    cacheReadProviderMicrosPerMillion: read,
    cacheWriteProviderMicrosPerMillion: write,
  };
}

// Conversion is a tenant's internal credit policy, not a currency exchange rate.
export function suggestedCredits(rates: string[], unitsPerCurrency:number) {
  const convert=(rate:string)=>{
    const amount=toMicros(rate);
    if(!Number.isSafeInteger(amount) || !Number.isSafeInteger(unitsPerCurrency) || unitsPerCurrency<=0)return NaN;
    const units=Number((BigInt(amount)*BigInt(unitsPerCurrency)+500000n)/1000000n);
    return Number.isSafeInteger(units)?units:NaN;
  };
  return {
    inputCreditUnitsPerMillion:convert(rates[0]??""),
    outputCreditUnitsPerMillion:Math.max(1,convert(rates[1]??"")),
    cacheReadCreditUnitsPerMillion:convert(rates[2]??""),
    cacheWriteCreditUnitsPerMillion:convert(rates[3]??""),
  };
}

export function PricePresets({
  t,
  provider,
  model,
  rates,
  currency,
  apply,
}: {
  t: Translator;
  provider?: string;
  model?: string;
  rates: string[];
  currency: string;
  apply: (preset: PricePreset) => void;
}) {
  const matches = pricePresets.filter((p) => !model || (p.model === model && p.provider === provider));
  const [preset, setPreset] = useState<PricePreset>();
  const active = preset && matches.includes(preset) && currency === preset.currency &&
    preset.rates.every((rate, i) => rate === rates[i]) ? preset : undefined;
  if (!matches.length) return <small>{t.text("manualPrice")}</small>;
  const key = (p: PricePreset) => [p.provider, p.model, p.condition].join("/");
  return (
    <div className="pm-field">
      <span>{t.text("ratePreset")}</span>
      <Select aria-label={t.text("ratePreset")} value={active ? key(active) : ""}
        options={[{ value: "", label: t.text("choosePreset"), disabled: true },
          ...matches.map(p => ({ value: key(p), label: [p.model, t.text(p.condition), p.currency + " " + p.rates.join(" / ")].join(" · ") }))]}
        onValueChange={value => {
          const next = matches.find(p => key(p) === value);
          if (!next) return;
          setPreset(next);
          apply(next);
        }} />
      <small>{t.text("verifiedPrice")} {checkedOn}{" "}
        {active && <a href={active.source} target="_blank" rel="noopener noreferrer">{t.text("officialSource")}</a>}
      </small>
    </div>
  );
}
