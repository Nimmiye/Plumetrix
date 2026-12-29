import { useEffect, useState } from "react";
import { CartesianGrid, Line, LineChart, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { SeriesRow } from "@/data/analytics";
import { compact } from "@/lib/format";
import type { ChartMode } from "@/state/desk";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return reduced;
}

function Tip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ payload?: SeriesRow }>;
  label?: string;
}) {
  const row = payload?.[0]?.payload;
  if (!active || !row) return null;
  return (
    <div className="max-w-56 rounded-md border border-line bg-elevated px-3 py-2 text-xs">
      <div className="text-muted">{label}</div>
      <div className="mt-1 tabular-nums text-fg">Views {compact(row.views)}</div>
      <div className="tabular-nums text-fg">Engagements {compact(row.engagements)}</div>
      <div className="tabular-nums text-muted">Shares {compact(row.shares)}</div>
      {row.postLabel ? <div className="mt-1 text-muted">{row.postLabel}</div> : null}
    </div>
  );
}

function logDomain(values: number[]): [number, number] {
  const nums = values.filter((value) => value > 0);
  if (!nums.length) return [1, 10];
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  if (min === max) return [min / 2, max * 2];
  return [min / 1.25, max * 1.15];
}

export function TrendChart({ data, mode }: { data: SeriesRow[]; mode: ChartMode }) {
  const reduced = useReducedMotion();
  const animate = !reduced;
  const tick = { fill: "var(--color-faint)", fontSize: 12 };
  const interval = data.length > 40 ? 13 : data.length > 14 ? 3 : 0;
  const yKey = mode === "volume" ? "views" : "viewsIdx";
  const domain =
    mode === "volume"
      ? logDomain(data.map((row) => row.views))
      : logDomain(data.flatMap((row) => [row.viewsIdx, row.engIdx]));
  const marks = data.filter((row) => row.postCount > 0);

  return (
    <div className="h-64 w-full min-w-0 lg:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--color-line)" />
          <XAxis dataKey="label" tick={tick} axisLine={false} tickLine={false} interval={interval} minTickGap={16} />
          <YAxis
            scale="log"
            domain={domain}
            tick={tick}
            axisLine={false}
            tickLine={false}
            width={mode === "volume" ? 48 : 36}
            tickFormatter={(value: number) => (mode === "volume" ? compact(value) : String(Math.round(value)))}
          />
          <Tooltip content={<Tip />} cursor={{ stroke: "var(--color-line)" }} />
          <Line
            type="monotone"
            dataKey={yKey}
            stroke="var(--color-series)"
            strokeWidth={2}
            dot={false}
            activeDot={false}
            isAnimationActive={animate}
          />
          {mode === "shape" ? (
            <Line
              type="monotone"
              dataKey="engIdx"
              stroke="var(--color-accent)"
              strokeWidth={2}
              dot={false}
              activeDot={false}
              isAnimationActive={animate}
            />
          ) : null}
          {marks.map((row) => (
            <ReferenceDot
              key={row.date}
              x={row.label}
              y={row[yKey]}
              r={3.5}
              fill="var(--color-accent)"
              stroke="var(--color-elevated)"
              strokeWidth={1}
              ifOverflow="visible"
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
