import { Bookmark, Eye, Share2, UserPlus, Users, Percent } from "lucide-react";
import type { ReactNode } from "react";
import { Delta, Kicker, PointDelta, Segmented } from "@/components/chrome";
import { TrendChart } from "@/components/trend-chart";
import { compact } from "@/lib/format";
import { useDesk, type ChartMode } from "@/state/desk";
import { useSnapshot } from "@/state/use-snapshot";

function Metric({
  icon,
  label,
  value,
  note,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  note: ReactNode;
}) {
  return (
    <article className="rounded-xl border border-line bg-elevated p-4">
      <div className="flex items-center gap-2 text-xs text-muted">
        {icon}
        {label}
      </div>
      <div className="mt-3 text-2xl font-medium tracking-tight tabular-nums">{value}</div>
      <div className="mt-1 text-xs">{note}</div>
    </article>
  );
}

export function Overview() {
  const snap = useSnapshot();
  const mode = useDesk((s) => s.chartMode);
  const setMode = useDesk((s) => s.setChartMode);
  const platform = useDesk((s) => s.platform);
  const setPlatform = useDesk((s) => s.setPlatform);
  const setPost = useDesk((s) => s.setPost);
  const setSection = useDesk((s) => s.setSection);
  const parts = [
    { label: "Likes", value: snap.totals.likes, className: "bg-series2" },
    { label: "Comments", value: snap.totals.comments, className: "bg-faint" },
    { label: "Shares", value: snap.totals.shares, className: "bg-accent" },
    { label: "Saves", value: snap.totals.saves, className: "bg-series" },
  ];
  const partSum = parts.reduce((a, p) => a + p.value, 0) || 1;

  return (
    <div className="flex flex-col gap-6">
      <section aria-live="polite">
        <Kicker>as of Dec 24</Kicker>
        <h1 className="display mt-2">{snap.read.headline}</h1>
        <p className="mt-3 max-w-3xl text-sm text-pretty">{snap.read.body}</p>
      </section>

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-6">
        <Metric
          icon={<Eye className="size-3.5" aria-hidden />}
          label="Views"
          value={compact(snap.totals.views)}
          note={<Delta value={snap.deltas.views} />}
        />
        <Metric
          icon={<Share2 className="size-3.5" aria-hidden />}
          label="Shares"
          value={compact(snap.totals.shares)}
          note={<Delta value={snap.deltas.shares} />}
        />
        <Metric
          icon={<Percent className="size-3.5" aria-hidden />}
          label="Engagement"
          value={`${snap.er.toFixed(1)}%`}
          note={
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <PointDelta value={snap.erDelta} />
              <span className="text-faint">Line {snap.campaign.benchmarkEr.toFixed(1)}%</span>
            </span>
          }
        />
        <Metric
          icon={<Bookmark className="size-3.5" aria-hidden />}
          label="Saves"
          value={compact(snap.totals.saves)}
          note={<Delta value={snap.deltas.saves} />}
        />
        <Metric
          icon={<UserPlus className="size-3.5" aria-hidden />}
          label="Followers"
          value={compact(snap.totals.follows)}
          note={<Delta value={snap.deltas.follows} />}
        />
        <Metric
          icon={<Users className="size-3.5" aria-hidden />}
          label="Daily reach"
          value={compact(snap.avgDailyReach)}
          note={<Delta value={snap.deltas.reach} />}
        />
      </section>

      <div className="grid gap-3 lg:grid-cols-5">
        <section className="rounded-xl border border-line bg-elevated p-4 lg:col-span-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-sm font-medium">{mode === "shape" ? "Shape of the window" : "Volume"}</h2>
              <p className="mt-1 text-xs text-muted">
                {mode === "shape"
                  ? "Log scale. 100 is an average day. Dots mark a piece going up."
                  : "Log scale, so one viral day does not flatten the rest. Dots mark a piece."}
              </p>
            </div>
            <Segmented<ChartMode>
              label="Chart mode"
              value={mode}
              onChange={setMode}
              options={[
                { value: "shape", label: "Shape" },
                { value: "volume", label: "Volume" },
              ]}
            />
          </div>
          <div className="mt-4 flex gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block size-2 rounded-full bg-series" aria-hidden />
              Views
            </span>
            {mode === "shape" ? (
              <span className="inline-flex items-center gap-2">
                <span className="inline-block size-2 rounded-full bg-accent" aria-hidden />
                Engagements
              </span>
            ) : null}
          </div>
          <div className="mt-2">
            <TrendChart data={snap.series} mode={mode} />
          </div>
        </section>

        <section className="rounded-xl border border-line bg-elevated p-4 lg:col-span-2">
          <h2 className="text-sm font-medium">Where views came from</h2>
          <p className="mt-1 text-xs text-muted">Tap a platform to filter the desk. Tap again for all.</p>
          <div className="mt-3">
            {snap.platforms.map((item) => {
              const on = platform === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPlatform(on ? "all" : item.id)}
                  className="flex min-h-11 w-full items-center gap-3 text-left"
                >
                  <span className={"w-24 shrink-0 text-sm " + (on ? "text-fg" : "text-muted")}>{item.label}</span>
                  <span className="h-2 flex-1 rounded-full bg-bg">
                    <span
                      className={"block h-2 rounded-full " + (on ? "bg-accent" : "bg-series2")}
                      style={{ width: `${Math.max(2, item.share)}%` }}
                    />
                  </span>
                  <span className="w-10 shrink-0 text-right text-xs tabular-nums text-muted">{item.share.toFixed(0)}%</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 border-t border-line pt-4">
            <h2 className="text-sm font-medium">What the engagement was</h2>
            <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-bg">
              {parts.map((part) => (
                <div
                  key={part.label}
                  className={part.className}
                  style={{ width: `${(part.value / partSum) * 100}%` }}
                  title={part.label}
                />
              ))}
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted">
              {parts.map((part) => (
                <li key={part.label} className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <span className={"inline-block size-2 rounded-full " + part.className} aria-hidden />
                    {part.label}
                  </span>
                  <span className="tabular-nums text-fg">{compact(part.value)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 border-t border-line pt-4">
            <h2 className="text-sm font-medium">Posted against always-on</h2>
            <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-bg">
              <div className="bg-series" style={{ width: `${snap.postedPct}%` }} />
              <div className="bg-series3" style={{ width: `${snap.alwaysPct}%` }} />
            </div>
            <p className="mt-3 text-xs text-muted">
              <span className="tabular-nums text-fg">{snap.postedPct.toFixed(0)}%</span> posted work ·{" "}
              <span className="tabular-nums text-fg">{snap.alwaysPct.toFixed(0)}%</span> always-on community
            </p>
          </div>
        </section>
      </div>

      <section>
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="text-sm font-medium">What moved</h2>
          <button type="button" onClick={() => setSection("content")} className="h-11 text-sm text-muted hover:text-fg">
            All pieces
          </button>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {snap.signals.map((signal) => {
            const inner = (
              <>
                <p className="text-xs text-muted">{signal.label}</p>
                <h3 className="mt-2 text-base font-medium">{signal.title}</h3>
                <p className="mt-2 text-xs text-muted">{signal.detail}</p>
              </>
            );
            return signal.postId ? (
              <button
                key={signal.label}
                type="button"
                onClick={() => setPost(signal.postId ?? null)}
                className="rounded-xl border border-line bg-elevated p-4 text-left hover:bg-subtle"
              >
                {inner}
              </button>
            ) : (
              <article key={signal.label} className="rounded-xl border border-line bg-elevated p-4">
                {inner}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
