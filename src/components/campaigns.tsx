import { useMemo } from "react";
import { CAMPAIGNS, computeSnapshot, longDate } from "@/data/analytics";
import { compact, money } from "@/lib/format";
import { useDesk } from "@/state/desk";

export function Campaigns() {
  const range = useDesk((s) => s.range);
  const platform = useDesk((s) => s.platform);
  const active = useDesk((s) => s.campaignId);
  const setCampaign = useDesk((s) => s.setCampaign);
  const setSection = useDesk((s) => s.setSection);
  const cards = useMemo(
    () => CAMPAIGNS.map((campaign) => computeSnapshot(campaign.id, range, platform)),
    [range, platform],
  );

  return (
    <div className="flex flex-col gap-5">
      <header>
        <h1 className="display">Campaigns</h1>
        <p className="mt-3 max-w-3xl text-sm text-pretty text-muted">
          Window numbers follow the filters. Spend, CPM, and the view goal stay at campaign level, across every
          platform since the start date.
        </p>
      </header>
      <div className="flex flex-col gap-3">
        {cards.map((snap) => {
          const on = snap.campaign.id === active;
          const progress = Math.min(100, snap.since.progress);
          return (
            <article key={snap.campaign.id} className="rounded-xl border border-line bg-elevated p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-medium">{snap.campaign.name}</h2>
                    <span className="text-xs text-muted">{snap.campaign.status}</span>
                    {on ? <span className="text-xs text-accent">On the desk</span> : null}
                  </div>
                  <p className="mt-1 text-sm text-muted">{snap.campaign.brief}</p>
                  <p className="mt-1 text-xs text-faint">
                    {snap.campaign.client} · {longDate(snap.campaign.start)} – {longDate(snap.campaign.end)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCampaign(snap.campaign.id);
                    setSection("overview");
                  }}
                  className="h-11 rounded-sm border border-line px-3 text-sm hover:bg-subtle"
                >
                  {on ? "Reading" : "Read this"}
                </button>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-faint">Views in window</dt>
                  <dd className="mt-1 text-base font-medium tabular-nums">{compact(snap.totals.views)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-faint">Engagement</dt>
                  <dd className="mt-1 text-base font-medium tabular-nums">{snap.er.toFixed(1)}%</dd>
                </div>
                <div>
                  <dt className="text-xs text-faint">Shares</dt>
                  <dd className="mt-1 text-base font-medium tabular-nums">{compact(snap.totals.shares)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-faint">Followers</dt>
                  <dd className="mt-1 text-base font-medium tabular-nums">{compact(snap.totals.follows)}</dd>
                </div>
              </dl>

              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-3 text-xs text-muted">
                  <span>View goal, all platforms since {longDate(snap.campaign.start)}</span>
                  <span className="tabular-nums text-fg">
                    {compact(snap.since.views)} / {compact(snap.campaign.goalViews)}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-bg">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-faint">Spent</dt>
                  <dd className="mt-1 tabular-nums text-fg">
                    {money(snap.campaign.spent)} / {money(snap.campaign.budget)}
                  </dd>
                </div>
                <div>
                  <dt className="text-faint">CPM</dt>
                  <dd className="mt-1 tabular-nums text-fg">{snap.since.cpm === null ? "—" : money(snap.since.cpm)}</dd>
                </div>
                <div>
                  <dt className="text-faint">Cost / engagement</dt>
                  <dd className="mt-1 tabular-nums text-fg">{snap.since.cpe === null ? "—" : money(snap.since.cpe)}</dd>
                </div>
                <div>
                  <dt className="text-faint">Rate since start</dt>
                  <dd className="mt-1 tabular-nums text-fg">
                    {snap.since.er.toFixed(1)}% · line {snap.campaign.benchmarkEr.toFixed(1)}%
                  </dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
    </div>
  );
}
