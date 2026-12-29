import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { creatorById, longDate, PLATFORM_LABEL, type Post } from "@/data/analytics";
import { full, rate } from "@/lib/format";
import { useDesk } from "@/state/desk";
import { useSnapshot } from "@/state/use-snapshot";

function erOf(post: Post): number {
  return rate(post.likes + post.comments + post.shares + post.saves, post.views);
}

export function PostDrawer() {
  const postId = useDesk((s) => s.postId);
  const setPost = useDesk((s) => s.setPost);
  const snap = useSnapshot();
  const closeRef = useRef<HTMLButtonElement>(null);
  const post = snap.posts.find((item) => item.id === postId);

  useEffect(() => {
    if (!post) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPost(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [post, setPost]);

  if (!post) return null;
  const creator = creatorById(post.creatorId);
  const peers = snap.posts.filter((item) => item.creatorId === post.creatorId);
  const peerEr = peers.length ? peers.reduce((sum, item) => sum + erOf(item), 0) / peers.length : erOf(post);
  const thisEr = erOf(post);
  const gap = thisEr - peerEr;
  const postedViews = snap.posts.reduce((sum, item) => sum + item.views, 0);
  const share = postedViews > 0 ? (post.views / postedViews) * 100 : 0;

  const stats = [
    ["Views", full(post.views)],
    ["Reach", full(post.reach)],
    ["Shares", full(post.shares)],
    ["Saves", full(post.saves)],
    ["Likes", full(post.likes)],
    ["Comments", full(post.comments)],
    ["Followers", full(post.follows)],
    ["Rate", `${thisEr.toFixed(1)}%`],
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button type="button" aria-label="Close piece" className="absolute inset-0 bg-bg/80" onClick={() => setPost(null)} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="piece-title"
        className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-line bg-elevated p-4 sm:rounded-l-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs text-muted">
            {PLATFORM_LABEL[post.platform]} · {post.format} · {longDate(post.date)}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setPost(null)}
            className="grid size-11 shrink-0 place-items-center rounded-sm border border-line"
            aria-label="Close"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <h2 id="piece-title" className="display mt-3 text-balance">
          {post.title}
        </h2>
        <p className="mt-2 text-sm text-muted">
          {creator?.name} · {creator?.handle}
        </p>
        <p className="mt-4 border-l border-line pl-3 text-sm">{post.caption}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-md bg-bg px-3 py-2">
              <dt className="text-xs text-faint">{label}</dt>
              <dd className="mt-1 text-base font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted">
          {peers.length < 2
            ? "This is their only piece in the window."
            : Math.abs(gap) < 0.15
              ? `In line with their other pieces here, which sit at ${peerEr.toFixed(1)}%.`
              : `${gap > 0 ? "Above" : "Below"} their other pieces here by ${Math.abs(gap).toFixed(1)} points. Their window rate is ${peerEr.toFixed(1)}%.`}
        </p>
        <p className="mt-2 text-sm text-muted">
          {share.toFixed(0)}% of posted views in this filter. Shared {rate(post.shares, post.views).toFixed(1)}% · saved{" "}
          {rate(post.saves, post.views).toFixed(1)}%.
        </p>
      </aside>
    </div>
  );
}
