import { useMemo, useState } from "react";
import { Kicker, Segmented } from "@/components/chrome";
import { creatorById, longDate, PLATFORM_LABEL, type Post } from "@/data/analytics";
import { compact, full, rate } from "@/lib/format";
import { useDesk, type SortKey } from "@/state/desk";
import { useSnapshot } from "@/state/use-snapshot";

function erOf(post: Post): number {
  return rate(post.likes + post.comments + post.shares + post.saves, post.views);
}

export function Content() {
  const snap = useSnapshot();
  const sort = useDesk((s) => s.sort);
  const setSort = useDesk((s) => s.setSort);
  const setPost = useDesk((s) => s.setPost);
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = snap.posts.filter((post) => {
      if (!q) return true;
      const creator = creatorById(post.creatorId);
      return (
        post.title.toLowerCase().includes(q) ||
        post.format.toLowerCase().includes(q) ||
        (creator?.name.toLowerCase().includes(q) ?? false) ||
        (creator?.handle.toLowerCase().includes(q) ?? false)
      );
    });
    return filtered.sort((a, b) => {
      if (sort === "shares") return b.shares - a.shares;
      if (sort === "saves") return b.saves - a.saves;
      if (sort === "rate") return erOf(b) - erOf(a);
      return b.views - a.views;
    });
  }, [snap.posts, query, sort]);

  return (
    <div className="flex flex-col gap-5">
      <header>
        <Kicker />
        <h1 className="display mt-2">Content</h1>
        <p className="mt-3 max-w-3xl text-sm text-pretty text-muted">
          Every piece that went up in this window. Open one to see how it sits against that creator's other work.
        </p>
      </header>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter by piece or creator"
          aria-label="Filter pieces"
          className="h-11 w-full rounded-md border border-line bg-elevated px-3 text-sm placeholder:text-faint sm:max-w-sm"
        />
        <Segmented<SortKey>
          label="Sort"
          value={sort}
          onChange={setSort}
          options={[
            { value: "views", label: "Views" },
            { value: "rate", label: "Rate" },
            { value: "shares", label: "Shares" },
            { value: "saves", label: "Saves" },
          ]}
        />
      </div>
      <p className="text-xs text-muted">{rows.length} pieces</p>
      {rows.length === 0 ? (
        <p className="rounded-xl border border-line bg-elevated p-4 text-sm text-muted">
          Nothing in this window matches. Widen the range or clear the filter.
        </p>
      ) : (
        <>
          <div className="hidden md:block">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-muted">
                <tr>
                  <th className="py-2 pr-3 font-medium" scope="col">
                    Piece
                  </th>
                  <th className="py-2 pr-3 font-medium" scope="col">
                    Creator
                  </th>
                  <th className="py-2 pr-3 text-right font-medium" scope="col">
                    Views
                  </th>
                  <th className="py-2 pr-3 text-right font-medium" scope="col">
                    Rate
                  </th>
                  <th className="py-2 pr-3 text-right font-medium" scope="col">
                    Shares
                  </th>
                  <th className="py-2 text-right font-medium" scope="col">
                    Saves
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((post) => {
                  const creator = creatorById(post.creatorId);
                  return (
                    <tr
                      key={post.id}
                      tabIndex={0}
                      onClick={() => setPost(post.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setPost(post.id);
                        }
                      }}
                      className="cursor-pointer border-t border-line hover:bg-subtle"
                    >
                      <td className="py-3 pr-3">
                        <div className="font-medium">{post.title}</div>
                        <div className="text-xs text-muted">
                          {PLATFORM_LABEL[post.platform]} · {post.format} · {longDate(post.date)}
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-muted">{creator?.name}</td>
                      <td className="py-3 pr-3 text-right tabular-nums">{compact(post.views)}</td>
                      <td className="py-3 pr-3 text-right tabular-nums">{erOf(post).toFixed(1)}%</td>
                      <td className="py-3 pr-3 text-right tabular-nums">{compact(post.shares)}</td>
                      <td className="py-3 text-right tabular-nums">{compact(post.saves)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-3 md:hidden">
            {rows.map((post) => {
              const creator = creatorById(post.creatorId);
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setPost(post.id)}
                  className="rounded-xl border border-line bg-elevated p-4 text-left"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-base font-medium">{post.title}</h2>
                    <span className="shrink-0 tabular-nums">{compact(post.views)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {creator?.name} · {PLATFORM_LABEL[post.platform]} · {post.format}
                  </p>
                  <p className="mt-3 text-xs tabular-nums text-muted">
                    {erOf(post).toFixed(1)}% rate · {full(post.shares)} shares · {full(post.saves)} saves
                  </p>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
