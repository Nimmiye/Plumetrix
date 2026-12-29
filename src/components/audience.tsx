import { useEffect, useMemo, useState } from "react";
import { Kicker } from "@/components/chrome";
import { compact, rate } from "@/lib/format";
import { useDesk } from "@/state/desk";
import { useSnapshot } from "@/state/use-snapshot";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAYS_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const BLOCKS = [
  { short: "12a", long: "12a–4a" },
  { short: "4a", long: "4a–8a" },
  { short: "8a", long: "8a–12p" },
  { short: "12p", long: "12p–4p" },
  { short: "4p", long: "4p–8p" },
  { short: "8p", long: "8p–12a" },
];

function heatWord(value: number): string {
  if (value > 0.85) return "the busiest pocket";
  if (value > 0.65) return "loud";
  if (value > 0.4) return "steady";
  return "quiet";
}

const GENDER_CLASS = ["bg-series", "bg-series2", "bg-accent"];

export function Audience() {
  const snap = useSnapshot();
  const campaignId = useDesk((s) => s.campaignId);
  const platform = useDesk((s) => s.platform);
  const [sel, setSel] = useState<{ d: number; b: number } | null>(null);

  useEffect(() => {
    setSel(null);
  }, [campaignId, platform]);

  const hottest = useMemo(() => {
    let best = { d: 0, b: 0, v: -1 };
    snap.audience.heat.forEach((row, d) => {
      row.forEach((v, b) => {
        if (v > best.v) best = { d, b, v };
      });
    });
    return best;
  }, [snap.audience.heat]);

  const active = sel ?? { d: hottest.d, b: hottest.b };
  const activeValue = snap.audience.heat[active.d]?.[active.b] ?? 0;
  const followsPerK = snap.totals.views > 0 ? (snap.totals.follows / snap.totals.views) * 1000 : 0;
  const commentsPerK = snap.totals.views > 0 ? (snap.totals.comments / snap.totals.views) * 1000 : 0;

  return (
    <div className="flex flex-col gap-5">
      <header>
        <Kicker>trailing audience shape</Kicker>
        <h1 className="display mt-2">Audience</h1>
        <p className="mt-3 max-w-3xl text-sm text-pretty">{snap.response}</p>
        <p className="mt-2 max-w-3xl text-xs text-muted">
          Age, gender, and the hour grid follow the platform filter and the trailing 90 days. They do not shrink
          when you switch to 7 days. Cities and interests belong to the campaign.
        </p>
      </header>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Save rate" value={`${rate(snap.totals.saves, snap.totals.views).toFixed(1)}%`} />
        <Stat label="Share rate" value={`${rate(snap.totals.shares, snap.totals.views).toFixed(1)}%`} />
        <Stat label="Comments / 1K views" value={commentsPerK.toFixed(1)} />
        <Stat label="Follows / 1K views" value={followsPerK.toFixed(1)} />
      </section>

      <section className="rounded-xl border border-line bg-elevated p-4">
        <h2 className="text-sm font-medium">When they are here</h2>
        <p className="mt-1 text-xs text-muted">
          {DAYS[active.d]} · {BLOCKS[active.b]?.long} · {heatWord(activeValue)}
        </p>
        <div className="mt-4">
          <div className="heat-grid mb-1">
            <span />
            {BLOCKS.map((block) => (
              <span key={block.short} className="text-center text-xs text-faint">
                {block.short}
              </span>
            ))}
          </div>
          <div className="heat-grid">
            {snap.audience.heat.map((row, d) => (
              <div key={DAYS[d]} className="contents">
                <span className="self-center text-xs text-faint">{DAYS_SHORT[d]}</span>
                {row.map((value, b) => {
                  const on = active.d === d && active.b === b;
                  return (
                    <button
                      key={`${d}-${b}`}
                      type="button"
                      aria-label={`${DAYS[d]} ${BLOCKS[b]?.long}, ${heatWord(value)}`}
                      aria-pressed={on}
                      onClick={() => setSel({ d, b })}
                      className={"h-11 rounded-sm bg-accent " + (on ? "ring-2 ring-fg" : "")}
                      style={{ opacity: 0.16 + value * 0.84 }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs text-faint">Quieter cells are overnight. The brightest cell is the habit, not a single post.</p>
      </section>

      <div className="grid gap-3 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-elevated p-4">
          <h2 className="text-sm font-medium">Age</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {snap.audience.ages.map((band) => (
              <li key={band.label}>
                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-muted">{band.label}</span>
                  <span className="tabular-nums">{band.pct.toFixed(0)}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-bg">
                  <div className="h-2 rounded-full bg-series" style={{ width: `${band.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-line bg-elevated p-4">
          <h2 className="text-sm font-medium">Gender</h2>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-bg">
            {snap.audience.genders.map((item, index) => (
              <div
                key={item.label}
                className={GENDER_CLASS[index] ?? "bg-series"}
                style={{ width: `${item.pct}%` }}
              />
            ))}
          </div>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {snap.audience.genders.map((item, index) => (
              <li key={item.label} className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-muted">
                  <span className={"inline-block size-2 rounded-full " + (GENDER_CLASS[index] ?? "bg-series")} aria-hidden />
                  {item.label}
                </span>
                <span className="tabular-nums">{item.pct.toFixed(0)}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-faint">Reported the way platforms hand it over. Unspecified stays in the mix.</p>
        </section>

        <section className="rounded-xl border border-line bg-elevated p-4">
          <h2 className="text-sm font-medium">Cities</h2>
          <p className="mt-1 text-xs text-muted">Top of the mix, not the whole map.</p>
          <ul className="mt-4 flex flex-col gap-3">
            {snap.audience.geos.map((geo) => (
              <li key={geo.city} className="flex items-center gap-3">
                <span className="w-28 shrink-0 text-sm">{geo.city}</span>
                <span className="h-2 flex-1 rounded-full bg-bg">
                  <span className="block h-2 rounded-full bg-series2" style={{ width: `${geo.pct}%` }} />
                </span>
                <span className="w-10 text-right text-xs tabular-nums text-muted">{geo.pct.toFixed(0)}%</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-line bg-elevated p-4">
          <h2 className="text-sm font-medium">Interests sitting next to the work</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {snap.audience.interests.map((item) => (
              <li key={item.name}>
                <div className="flex items-baseline justify-between text-sm">
                  <span>{item.name}</span>
                  <span className="text-xs tabular-nums text-muted">{item.pct.toFixed(0)}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-bg">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${item.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-faint">
            Window followers gained: <span className="tabular-nums text-muted">{compact(snap.totals.follows)}</span>
          </p>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-xl border border-line bg-elevated p-4">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-2 text-2xl font-medium tabular-nums tracking-tight">{value}</div>
    </article>
  );
}
