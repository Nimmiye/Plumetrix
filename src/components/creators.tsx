import { Kicker } from "@/components/chrome";
import { compact } from "@/lib/format";
import { useDesk } from "@/state/desk";
import { useSnapshot } from "@/state/use-snapshot";

function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("");
}

export function Creators() {
  const snap = useSnapshot();
  const pins = useDesk((s) => s.pins);
  const compare = useDesk((s) => s.compare);
  const togglePin = useDesk((s) => s.togglePin);
  const toggleCompare = useDesk((s) => s.toggleCompare);

  const rows = [...snap.creators].sort((a, b) => {
    const ap = pins.includes(a.creator.id) ? 1 : 0;
    const bp = pins.includes(b.creator.id) ? 1 : 0;
    if (ap !== bp) return bp - ap;
    return b.totals.views - a.totals.views;
  });

  const pair = compare
    .map((id) => rows.find((row) => row.creator.id === id))
    .filter((row): row is (typeof rows)[number] => Boolean(row));

  return (
    <div className="flex flex-col gap-5">
      <header>
        <Kicker />
        <h1 className="display mt-2">Creators</h1>
        <p className="mt-3 max-w-3xl text-sm text-pretty text-muted">
          Numbers here are posted work only, inside the window. Fit is a read on the brief, not a follower count.
          Pin someone to keep them at the top. Compare any two.
        </p>
      </header>

      {pair.length === 2 ? (
        <Compare a={pair[0]} b={pair[1]} />
      ) : (
        <p className="text-sm text-muted">
          {pair.length === 1 ? "Pick one more creator to put them side by side." : "Select two creators to compare."}
        </p>
      )}

      {rows.length === 0 ? (
        <p className="rounded-xl border border-line bg-elevated p-4 text-sm text-muted">
          No creators on this platform for the campaign.
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {rows.map((row) => {
            const pinned = pins.includes(row.creator.id);
            const comparing = compare.includes(row.creator.id);
            return (
              <article key={row.creator.id} className="rounded-xl border border-line bg-elevated p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="grid size-11 shrink-0 place-items-center rounded-md bg-subtle text-sm font-medium"
                      aria-hidden
                    >
                      {initials(row.creator.name)}
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-medium">{row.creator.name}</h2>
                      <p className="truncate text-xs text-muted">
                        {row.creator.handle} · {row.creator.base}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-faint">Fit</div>
                    <div className="text-lg font-medium tabular-nums">{row.fit.score}</div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted">{row.fit.why}</p>
                <p className="mt-1 text-xs text-faint">{row.creator.lane}</p>
                {row.posts === 0 ? (
                  <p className="mt-4 text-sm text-muted">No piece in this window.</p>
                ) : (
                  <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <dt className="text-faint">Views</dt>
                      <dd className="mt-1 tabular-nums text-fg">{compact(row.totals.views)}</dd>
                    </div>
                    <div>
                      <dt className="text-faint">Engagement</dt>
                      <dd className="mt-1 tabular-nums text-fg">{row.er.toFixed(1)}%</dd>
                    </div>
                    <div>
                      <dt className="text-faint">Saves</dt>
                      <dd className="mt-1 tabular-nums text-fg">{compact(row.totals.saves)}</dd>
                    </div>
                  </dl>
                )}
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    aria-pressed={comparing}
                    onClick={() => toggleCompare(row.creator.id)}
                    className={
                      "h-11 flex-1 rounded-sm border text-sm " +
                      (comparing ? "border-fg bg-fg font-medium text-bg" : "border-line hover:bg-subtle")
                    }
                  >
                    {comparing ? "Comparing" : "Compare"}
                  </button>
                  <button
                    type="button"
                    aria-pressed={pinned}
                    onClick={() => togglePin(row.creator.id)}
                    className={
                      "h-11 flex-1 rounded-sm border text-sm " +
                      (pinned ? "border-accent text-accent" : "border-line hover:bg-subtle")
                    }
                  >
                    {pinned ? "Pinned" : "Pin"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Compare({
  a,
  b,
}: {
  a: ReturnType<typeof useSnapshot>["creators"][number];
  b: ReturnType<typeof useSnapshot>["creators"][number];
}) {
  const metrics: { label: string; left: number; right: number; fmt: (n: number) => string }[] = [
    { label: "Views", left: a.totals.views, right: b.totals.views, fmt: compact },
    { label: "Engagement", left: a.er, right: b.er, fmt: (n) => `${n.toFixed(1)}%` },
    { label: "Shares", left: a.totals.shares, right: b.totals.shares, fmt: compact },
    { label: "Saves", left: a.totals.saves, right: b.totals.saves, fmt: compact },
    { label: "Followers", left: a.totals.follows, right: b.totals.follows, fmt: compact },
    { label: "Fit", left: a.fit.score, right: b.fit.score, fmt: (n) => String(Math.round(n)) },
  ];

  return (
    <section className="rounded-xl border border-line bg-elevated p-4">
      <h2 className="text-sm font-medium">Side by side</h2>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <div className="text-sm font-medium">{a.creator.name}</div>
          <div className="text-xs text-muted">{a.creator.handle}</div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium">{b.creator.name}</div>
          <div className="text-xs text-muted">{b.creator.handle}</div>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {metrics.map((metric) => {
          const max = Math.max(metric.left, metric.right, 1);
          return (
            <div key={metric.label}>
              <div className="grid grid-cols-[1fr_auto_1fr] items-baseline gap-2 text-xs tabular-nums">
                <div className="text-right text-fg">{metric.fmt(metric.left)}</div>
                <div className="text-faint">{metric.label}</div>
                <div className="text-fg">{metric.fmt(metric.right)}</div>
              </div>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <div className="flex h-2 items-center">
                  <div className="h-2 w-full rounded-full bg-bg">
                    <div
                      className="ml-auto h-2 rounded-full bg-series"
                      style={{ width: `${(metric.left / max) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="h-2 rounded-full bg-bg">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${(metric.right / max) * 100}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
