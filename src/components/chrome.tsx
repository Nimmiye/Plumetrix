import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy } from "lucide-react";
import { CAMPAIGNS, PLATFORMS, PLATFORM_LABEL, RANGES, type PlatformFilter, type RangeKey } from "@/data/analytics";
import { useDesk, type Section } from "@/state/desk";
import { useSnapshot } from "@/state/use-snapshot";

const NAV: { id: Section; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "campaigns", label: "Campaigns" },
  { id: "creators", label: "Creators" },
  { id: "content", label: "Content" },
  { id: "audience", label: "Audience" },
];

export function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="scroll-none inline-flex max-w-full gap-1 overflow-x-auto rounded-md bg-subtle p-1"
    >
      {options.map((option) => {
        const on = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(option.value)}
            className={
              "h-11 shrink-0 rounded-sm px-3 text-sm " +
              (on ? "bg-fg font-medium text-bg" : "text-muted hover:text-fg")
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function Delta({ value }: { value: number | null }) {
  if (value === null || !Number.isFinite(value)) {
    return <span className="text-faint">No prior</span>;
  }
  const up = value >= 0;
  return (
    <span className={"tabular-nums " + (up ? "text-up" : "text-down")}>
      {up ? "+" : "−"}
      {Math.abs(value).toFixed(1)}%
    </span>
  );
}

export function PointDelta({ value }: { value: number | null }) {
  if (value === null || !Number.isFinite(value)) {
    return <span className="text-faint">No prior</span>;
  }
  const up = value >= 0;
  return (
    <span className={"tabular-nums " + (up ? "text-up" : "text-down")}>
      {up ? "+" : "−"}
      {Math.abs(value).toFixed(1)} pt
    </span>
  );
}

function CampaignSwitcher() {
  const campaignId = useDesk((s) => s.campaignId);
  const setCampaign = useDesk((s) => s.setCampaign);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = CAMPAIGNS.find((c) => c.id === campaignId) ?? CAMPAIGNS[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 w-full items-center justify-between gap-3 rounded-md border border-line bg-elevated px-3 py-2 text-left"
      >
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium">{current.name}</span>
          <span className="block truncate text-xs text-muted">
            {current.client} · {current.status}
          </span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-muted" aria-hidden />
      </button>
      {open ? (
        <div
          role="listbox"
          aria-label="Campaign"
          className="absolute left-0 right-0 z-40 mt-1 rounded-lg border border-line bg-elevated p-1"
        >
          {CAMPAIGNS.map((campaign) => {
            const on = campaign.id === current.id;
            return (
              <button
                key={campaign.id}
                type="button"
                role="option"
                aria-selected={on}
                onClick={() => {
                  setCampaign(campaign.id);
                  setOpen(false);
                }}
                className={
                  "flex min-h-11 w-full items-center justify-between gap-3 rounded-sm px-3 py-2 text-left " +
                  (on ? "bg-subtle" : "hover:bg-subtle")
                }
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm">{campaign.name}</span>
                  <span className="block truncate text-xs text-muted">{campaign.brief}</span>
                </span>
                <span className="shrink-0 text-xs text-faint">{campaign.status}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function CopyBrief() {
  const brief = useSnapshot().brief;
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    setState("idle");
  }, [brief]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={() => void copy()}
      className="inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-ink"
    >
      {state === "copied" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span className="sm:hidden">{state === "copied" ? "Copied" : state === "failed" ? "Failed" : "Copy"}</span>
      <span className="hidden sm:inline">
        {state === "copied" ? "Brief copied" : state === "failed" ? "Could not copy" : "Copy brief"}
      </span>
    </button>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const section = useDesk((s) => s.section);
  const setSection = useDesk((s) => s.setSection);
  const range = useDesk((s) => s.range);
  const setRange = useDesk((s) => s.setRange);
  const platform = useDesk((s) => s.platform);
  const setPlatform = useDesk((s) => s.setPlatform);

  useEffect(() => {
    void useDesk.persist.rehydrate();
  }, []);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line bg-bg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-4">
          <div>
            <div className="font-display text-2xl leading-none tracking-tight">Chorus</div>
            <p className="mt-1 text-xs text-muted">Partnership analytics</p>
          </div>
          <CopyBrief />
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-3">
          <CampaignSwitcher />
        </div>
        <nav aria-label="Sections" className="scroll-none mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-3">
          {NAV.map((item) => {
            const on = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => setSection(item.id)}
                className={
                  "h-11 shrink-0 rounded-sm px-3 text-sm " + (on ? "bg-fg font-medium text-bg" : "text-muted hover:text-fg")
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Segmented<RangeKey>
            label="Range"
            value={range}
            onChange={setRange}
            options={RANGES.map((item) => ({ value: item.id, label: item.label }))}
          />
          <Segmented<PlatformFilter>
            label="Platform"
            value={platform}
            onChange={setPlatform}
            options={[
              { value: "all", label: "All" },
              ...PLATFORMS.map((id) => ({ value: id, label: PLATFORM_LABEL[id] })),
            ]}
          />
        </div>
      </div>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      <footer className="mx-auto max-w-6xl px-4 pb-10 text-xs text-faint">
        Sample desk as of Dec 24, 2026. Chorus reads a studio book — it is not connected to a live ad account.
      </footer>
    </div>
  );
}

export function Kicker({ children }: { children?: React.ReactNode }) {
  const snap = useSnapshot();
  return (
    <p className="text-xs text-muted">
      {snap.campaign.name} · {snap.rangeLabel} · {snap.platformLabel}
      {children ? <span> · {children}</span> : null}
    </p>
  );
}
