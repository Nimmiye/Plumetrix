import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PlatformFilter, RangeKey } from "@/data/analytics";

export type Section = "overview" | "campaigns" | "creators" | "content" | "audience";
export type ChartMode = "shape" | "volume";
export type SortKey = "views" | "rate" | "shares" | "saves";

type DeskState = {
  section: Section;
  campaignId: string;
  range: RangeKey;
  platform: PlatformFilter;
  chartMode: ChartMode;
  sort: SortKey;
  pins: string[];
  compare: string[];
  postId: string | null;
  setSection: (section: Section) => void;
  setCampaign: (campaignId: string) => void;
  setRange: (range: RangeKey) => void;
  setPlatform: (platform: PlatformFilter) => void;
  setChartMode: (chartMode: ChartMode) => void;
  setSort: (sort: SortKey) => void;
  togglePin: (id: string) => void;
  toggleCompare: (id: string) => void;
  setPost: (postId: string | null) => void;
};

export const useDesk = create<DeskState>()(
  persist(
    (set, get) => ({
      section: "overview",
      campaignId: "northline",
      range: "28d",
      platform: "all",
      chartMode: "shape",
      sort: "views",
      pins: [],
      compare: [],
      postId: null,
      setSection: (section) => set({ section }),
      setCampaign: (campaignId) => set({ campaignId, postId: null, compare: [] }),
      setRange: (range) => set({ range }),
      setPlatform: (platform) => set({ platform }),
      setChartMode: (chartMode) => set({ chartMode }),
      setSort: (sort) => set({ sort }),
      togglePin: (id) => {
        const pins = get().pins.includes(id) ? get().pins.filter((p) => p !== id) : [...get().pins, id];
        set({ pins });
      },
      toggleCompare: (id) => {
        const cur = get().compare;
        if (cur.includes(id)) set({ compare: cur.filter((c) => c !== id) });
        else if (cur.length >= 2) set({ compare: [cur[1]!, id] });
        else set({ compare: [...cur, id] });
      },
      setPost: (postId) => set({ postId }),
    }),
    {
      name: "chorus-desk",
      skipHydration: true,
      partialize: (s) => ({
        section: s.section,
        campaignId: s.campaignId,
        range: s.range,
        platform: s.platform,
        chartMode: s.chartMode,
        sort: s.sort,
        pins: s.pins,
      }),
    },
  ),
);
