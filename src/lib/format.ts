export function compact(n: number): string {
  const sign = n < 0 ? "−" : "";
  const v = Math.abs(n);
  if (v >= 1_000_000_000) return sign + trim(v / 1_000_000_000) + "B";
  if (v >= 1_000_000) return sign + trim(v / 1_000_000) + "M";
  if (v >= 10_000) return sign + trim(v / 1_000) + "K";
  if (v >= 1_000) return sign + trim(v / 1_000) + "K";
  return sign + Math.round(v).toLocaleString("en-US");
}

function trim(n: number): string {
  if (n >= 100) return n.toFixed(0);
  if (n >= 10) return n.toFixed(1).replace(/\.0$/, "");
  return n.toFixed(1).replace(/\.0$/, "");
}

export function full(n: number): string {
  return Math.round(n).toLocaleString("en-US");
}

export function money(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n < 100 ? 2 : 0,
  }).format(n);
}

export function deltaPct(current: number, prev: number): number | null {
  if (prev <= 0 || !Number.isFinite(prev)) return null;
  return ((current - prev) / prev) * 100;
}

export function rate(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return (part / whole) * 100;
}
