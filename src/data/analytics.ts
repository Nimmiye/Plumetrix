import { compact, deltaPct, full, money, rate } from "@/lib/format";

export const AS_OF_LABEL = "Dec 24, 2026";
const AS_OF_UTC = Date.UTC(2026, 11, 24);
const HISTORY = 180;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export type Platform = "instagram" | "tiktok" | "youtube" | "x";
export type PlatformFilter = "all" | Platform;
export type RangeKey = "7d" | "28d" | "90d";
export type PostFormat = "Reel" | "Short" | "Long" | "Carousel" | "Thread";

export const PLATFORMS: Platform[] = ["instagram", "tiktok", "youtube", "x"];

export const PLATFORM_LABEL: Record<PlatformFilter, string> = {
  all: "All platforms",
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X",
};

export const RANGES: { id: RangeKey; days: number; label: string; short: string }[] = [
  { id: "7d", days: 7, label: "7 days", short: "7d" },
  { id: "28d", days: 28, label: "28 days", short: "28d" },
  { id: "90d", days: 90, label: "90 days", short: "90d" },
];

export type Campaign = {
  id: string;
  name: string;
  client: string;
  category: string;
  benchmarkEr: number;
  status: "Live" | "Wrapped" | "Seeding";
  brief: string;
  budget: number;
  spent: number;
  start: string;
  end: string;
  goalViews: number;
};

export const CAMPAIGNS: Campaign[] = [
  {
    id: "northline",
    name: "Northline Winter",
    client: "Northline",
    category: "Outdoor",
    benchmarkEr: 3.2,
    status: "Live",
    brief: "Cold-weather kit, filmed where the weather does the selling.",
    budget: 240000,
    spent: 168400,
    start: "2026-10-06",
    end: "2026-12-31",
    goalViews: 20000000,
  },
  {
    id: "glass",
    name: "Glass & Grain",
    client: "Glass & Grain",
    category: "Beauty",
    benchmarkEr: 4.6,
    status: "Live",
    brief: "Texture-first skincare. Saves matter more than a spike.",
    budget: 180000,
    spent: 121000,
    start: "2026-10-20",
    end: "2027-01-15",
    goalViews: 14000000,
  },
  {
    id: "circuit",
    name: "Circuit Drop",
    client: "Circuit",
    category: "Tech",
    benchmarkEr: 2.4,
    status: "Wrapped",
    brief: "A pocket device, explained by someone who actually kept it.",
    budget: 96000,
    spent: 96000,
    start: "2026-09-15",
    end: "2026-12-20",
    goalViews: 8000000,
  },
  {
    id: "table",
    name: "Table for Twelve",
    client: "Table for Twelve",
    category: "Food",
    benchmarkEr: 5.0,
    status: "Seeding",
    brief: "One cook, a real grocery bill, twelve seats.",
    budget: 64000,
    spent: 18400,
    start: "2026-12-10",
    end: "2027-02-28",
    goalViews: 2000000,
  },
];

export type Creator = {
  id: string;
  name: string;
  handle: string;
  lane: string;
  base: string;
};

export const CREATORS: Creator[] = [
  { id: "mira", name: "Mira Chen", handle: "@mira.chen", lane: "Skin and daylight", base: "Seoul" },
  { id: "jonah", name: "Jonah Hale", handle: "@jonahhale", lane: "Field and gear", base: "Boulder" },
  { id: "asha", name: "Asha Okonkwo", handle: "@asha.cooks", lane: "Food, plainly", base: "Lagos" },
  { id: "leo", name: "Leo Park", handle: "@leopark", lane: "Specs, translated", base: "Austin" },
  { id: "sable", name: "Sable Voss", handle: "@sablevoss", lane: "Editorial beauty", base: "Paris" },
  { id: "nico", name: "Nico Alvarez", handle: "@nico.moves", lane: "Training, outside", base: "Mexico City" },
];

const FITS: Record<string, { score: number; why: string }> = {
  "northline:jonah": {
    score: 94,
    why: "Field credibility. The long films are where the kit gets trusted.",
  },
  "northline:nico": {
    score: 88,
    why: "Pace and pockets. The shorts make the product obvious in a single motion.",
  },
  "northline:mira": {
    score: 71,
    why: "Beautiful, slightly off-brief. Light outperforms the product detail.",
  },
  "glass:mira": {
    score: 91,
    why: "The lane she already owns. The save rate is the tell.",
  },
  "glass:sable": {
    score: 93,
    why: "Editorial, and the comments still ask where to buy.",
  },
  "glass:asha": {
    score: 76,
    why: "Food fame in a bathroom mirror. The market film is the one that fits.",
  },
  "circuit:leo": {
    score: 96,
    why: "He translates a spec sheet without talking down. Threads carry the shares.",
  },
  "circuit:jonah": {
    score: 64,
    why: "A useful skeptic. Thin overlap with the person who actually buys it.",
  },
  "table:asha": {
    score: 90,
    why: "The room trusts her with a grocery bill. That is the whole brief.",
  },
};

export type Post = {
  id: string;
  campaignId: string;
  creatorId: string;
  platform: Platform;
  format: PostFormat;
  title: string;
  caption: string;
  date: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  reach: number;
  follows: number;
};

export type DayPoint = {
  date: string;
  label: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  reach: number;
  follows: number;
};

export type Totals = DayPoint & { engagements: number };

export function isoDaysAgo(daysAgo: number): string {
  const d = new Date(AS_OF_UTC);
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

export function shortDate(iso: string): string {
  const [, m, day] = iso.split("-");
  return `${MONTHS[Number(m) - 1]} ${Number(day)}`;
}

export function longDate(iso: string): string {
  const [y, m, day] = iso.split("-");
  return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
}

function engagementsOf(p: { likes: number; comments: number; shares: number; saves: number }): number {
  return p.likes + p.comments + p.shares + p.saves;
}

let postSeq = 0;
function piece(
  daysAgo: number,
  campaignId: string,
  creatorId: string,
  platform: Platform,
  format: PostFormat,
  title: string,
  caption: string,
  views: number,
  likes: number,
  comments: number,
  shares: number,
  saves: number,
  reach: number,
  follows: number,
): Post {
  postSeq += 1;
  return {
    id: `p${postSeq}`,
    date: isoDaysAgo(daysAgo),
    campaignId,
    creatorId,
    platform,
    format,
    title,
    caption,
    views,
    likes,
    comments,
    shares,
    saves,
    reach,
    follows,
  };
}

export const POSTS: Post[] = [
  piece(1, "northline", "mira", "instagram", "Reel", "First light on the shell", "Dawn on the ridge, shell zipped, no voiceover.", 640000, 42000, 1900, 9800, 24600, 410000, 8200),
  piece(3, "northline", "jonah", "youtube", "Long", "The ridge that eats gloves", "One route, timed, with the kit weighed before and after.", 1840000, 46000, 6200, 18400, 22100, 980000, 14600),
  piece(4, "northline", "nico", "tiktok", "Short", "Four layers, one pocket", "Getting dressed in the wind, in under a minute.", 2120000, 168000, 4100, 62000, 18600, 1400000, 22100),
  piece(11, "northline", "jonah", "instagram", "Carousel", "What actually froze", "A ten-frame account of the night the zipper mattered.", 510000, 28000, 1400, 4200, 31000, 340000, 3900),
  piece(16, "northline", "nico", "tiktok", "Short", "Steep hour", "Hill repeats with the shell on. No gym.", 1560000, 121000, 3600, 44000, 9800, 1020000, 15400),
  piece(22, "northline", "mira", "tiktok", "Short", "Hands, not faces", "Close work on cuffs, breath, and the color of the light.", 870000, 64000, 2100, 19000, 14200, 560000, 7600),
  piece(34, "northline", "jonah", "youtube", "Long", "Kit, weighed", "Every gram, named, on a table in the mudroom.", 1240000, 31000, 4800, 11200, 15600, 720000, 9800),
  piece(52, "northline", "nico", "instagram", "Reel", "Basecamp breakfast", "Stove, coffee, the shell used as a seat.", 380000, 19000, 900, 2100, 8700, 250000, 1600),
  piece(70, "northline", "mira", "instagram", "Carousel", "Layer map", "A quiet diagram of what goes under the shell.", 290000, 15000, 700, 1600, 18400, 190000, 1200),

  piece(2, "glass", "sable", "instagram", "Reel", "Glass skin, real weather", "No filter, wind on the Seine, product only at the end.", 1320000, 98000, 5400, 21000, 86000, 890000, 18400),
  piece(5, "glass", "asha", "tiktok", "Short", "Grain, then glow", "Market spices on the counter, then the serum, same hands.", 980000, 86000, 3200, 28000, 21000, 640000, 9200),
  piece(6, "glass", "mira", "instagram", "Carousel", "The three textures", "Oil, cream, mist. Saved more than it was shared.", 760000, 54000, 2600, 9800, 62000, 510000, 7400),
  piece(14, "glass", "sable", "instagram", "Reel", "No filter, north light", "A window in the 11th, twenty seconds, one product.", 890000, 61000, 3100, 12400, 54000, 600000, 8100),
  piece(19, "glass", "asha", "tiktok", "Short", "Market run, bare face", "Lagos morning, grocery first, mirror second.", 1540000, 132000, 4800, 41000, 24600, 980000, 12800),
  piece(27, "glass", "mira", "tiktok", "Short", "Routine in a train window", "Seoul to Busan, the whole routine in the glass.", 640000, 48000, 1700, 14200, 16800, 420000, 4300),
  piece(41, "glass", "sable", "youtube", "Long", "A morning, uncut", "Forty minutes, almost no cuts, the order she actually uses.", 420000, 14000, 2900, 6100, 9800, 260000, 5100),
  piece(63, "glass", "asha", "instagram", "Reel", "Oil, salt, serum", "Cooking oil and face oil, deliberately confused, then not.", 310000, 22000, 980, 2400, 18600, 210000, 1900),

  piece(0, "circuit", "leo", "x", "Thread", "The spec sheet, translated", "Twelve posts. What the numbers mean on a Tuesday commute.", 186000, 4200, 980, 6400, 420, 140000, 860),
  piece(2, "circuit", "leo", "youtube", "Long", "Unbox, then a week of use", "The unbox is four minutes. The week is the rest.", 960000, 28000, 4100, 8600, 12400, 540000, 11200),
  piece(9, "circuit", "jonah", "youtube", "Long", "Does it survive a trail?", "Pocket device, mud, cold hands, an honest no on one feature.", 540000, 16000, 2200, 4800, 6100, 310000, 3900),
  piece(18, "circuit", "leo", "x", "Thread", "Five things the keynote skipped", "Battery curve, repair, and the button you will hate.", 240000, 6100, 1400, 9800, 510, 180000, 1200),
  piece(24, "circuit", "leo", "instagram", "Reel", "Desk, then pocket", "One device, two rooms, no music under the demo.", 210000, 9800, 640, 1600, 4200, 140000, 780),
  piece(45, "circuit", "leo", "youtube", "Long", "Battery, honestly", "A full drain, screen-on, the way a person actually uses it.", 780000, 21000, 3600, 7200, 9800, 450000, 8400),

  piece(1, "table", "asha", "tiktok", "Short", "Twelve seats, one pot", "The pot is the guest list. No styling, real portions.", 420000, 36000, 1600, 9800, 7400, 280000, 3100),
  piece(8, "table", "asha", "instagram", "Carousel", "The grocery, priced", "Every line of the receipt, then what it fed.", 180000, 12000, 540, 980, 8600, 120000, 640),
  piece(15, "table", "asha", "tiktok", "Short", "Salt late", "The moment the stew turned. She says when, not why.", 260000, 21000, 880, 5400, 3100, 170000, 1400),
];

const BASE_VIEWS: Record<string, Record<Platform, number>> = {
  northline: { instagram: 36000, tiktok: 68000, youtube: 22000, x: 5400 },
  glass: { instagram: 52000, tiktok: 39000, youtube: 7400, x: 3600 },
  circuit: { instagram: 11000, tiktok: 8600, youtube: 29000, x: 12500 },
  table: { instagram: 7200, tiktok: 14000, youtube: 1800, x: 420 },
};

const ORGANIC: Record<Platform, { likes: number; comments: number; shares: number; saves: number; reach: number; follows: number }> = {
  instagram: { likes: 0.028, comments: 0.0018, shares: 0.0036, saves: 0.0094, reach: 0.68, follows: 0.0011 },
  tiktok: { likes: 0.032, comments: 0.0016, shares: 0.0081, saves: 0.003, reach: 0.74, follows: 0.0014 },
  youtube: { likes: 0.015, comments: 0.0026, shares: 0.0032, saves: 0.0044, reach: 0.62, follows: 0.002 },
  x: { likes: 0.018, comments: 0.0022, shares: 0.01, saves: 0.0012, reach: 0.8, follows: 0.0006 },
};

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h / 1000;
}

function blank(date: string): DayPoint {
  return {
    date,
    label: shortDate(date),
    views: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    saves: 0,
    reach: 0,
    follows: 0,
  };
}

const DATES: string[] = Array.from({ length: HISTORY }, (_, i) => isoDaysAgo(HISTORY - 1 - i));

function organicViews(base: number, index: number, seed: number, weekend: boolean, platform: Platform): number {
  const wobble = 1 + Math.sin(index * 0.33 + seed) * 0.12 + Math.sin(index * 0.07 + seed * 2) * 0.06;
  let weekendMul = 1;
  if (weekend) weekendMul = platform === "youtube" ? 1.08 : platform === "x" ? 1.04 : 1.16;
  return Math.max(0, Math.round(base * wobble * weekendMul));
}

const seriesMap = new Map<string, DayPoint[]>();

for (const campaign of CAMPAIGNS) {
  for (const platform of PLATFORMS) {
    const seed = hash(campaign.id + platform);
    const points = DATES.map((date, index) => {
      const dow = new Date(`${date}T00:00:00Z`).getUTCDay();
      const weekend = dow === 0 || dow === 6;
      const views = organicViews(BASE_VIEWS[campaign.id][platform], index, seed, weekend, platform);
      const m = ORGANIC[platform];
      return {
        date,
        label: shortDate(date),
        views,
        likes: Math.round(views * m.likes),
        comments: Math.round(views * m.comments),
        shares: Math.round(views * m.shares),
        saves: Math.round(views * m.saves),
        reach: Math.round(views * m.reach),
        follows: Math.round(views * m.follows),
      };
    });
    seriesMap.set(`${campaign.id}:${platform}`, points);
  }
}

for (const post of POSTS) {
  const idx = DATES.indexOf(post.date);
  const row = seriesMap.get(`${post.campaignId}:${post.platform}`)?.[idx];
  if (!row) continue;
  row.views += post.views;
  row.likes += post.likes;
  row.comments += post.comments;
  row.shares += post.shares;
  row.saves += post.saves;
  row.reach += post.reach;
  row.follows += post.follows;
}

function addInto(target: DayPoint, source: DayPoint) {
  target.views += source.views;
  target.likes += source.likes;
  target.comments += source.comments;
  target.shares += source.shares;
  target.saves += source.saves;
  target.reach += source.reach;
  target.follows += source.follows;
}

export function getSeries(campaignId: string, platform: PlatformFilter): DayPoint[] {
  if (platform !== "all") return seriesMap.get(`${campaignId}:${platform}`) ?? [];
  const lists = PLATFORMS.map((p) => seriesMap.get(`${campaignId}:${p}`) ?? []);
  if (!lists[0]?.length) return [];
  return lists[0].map((_, i) => {
    const acc = blank(lists[0][i].date);
    for (const list of lists) addInto(acc, list[i]);
    return acc;
  });
}

export function sumPoints(points: DayPoint[]): Totals {
  const t = blank("1970-01-01");
  for (const p of points) addInto(t, p);
  return { ...t, engagements: engagementsOf(t) };
}

export function creatorById(id: string): Creator | undefined {
  return CREATORS.find((c) => c.id === id);
}

export function getPost(id: string): Post | undefined {
  return POSTS.find((p) => p.id === id);
}

const AGE_LABELS = ["13–17", "18–24", "25–34", "35–44", "45–54", "55+"];
const AGE_BASE: Record<Platform, number[]> = {
  instagram: [6, 22, 34, 22, 11, 5],
  tiktok: [14, 38, 28, 12, 5, 3],
  youtube: [8, 18, 30, 24, 13, 7],
  x: [3, 16, 36, 26, 13, 6],
};
const AGE_TILT: Record<string, number[]> = {
  northline: [0.5, 0.75, 1.05, 1.35, 1.25, 1.15],
  glass: [0.6, 1.25, 1.3, 0.9, 0.65, 0.45],
  circuit: [0.45, 0.95, 1.4, 1.25, 0.8, 0.5],
  table: [0.7, 1.35, 1.2, 0.85, 0.6, 0.45],
};
const GENDER_BASE: Record<Platform, number[]> = {
  instagram: [58, 36, 6],
  tiktok: [52, 42, 6],
  youtube: [34, 60, 6],
  x: [28, 66, 6],
};
const GENDER_TILT: Record<string, number[]> = {
  northline: [0.85, 1.2, 1],
  glass: [1.35, 0.7, 1],
  circuit: [0.7, 1.3, 1],
  table: [1.15, 0.9, 1],
};
const GENDER_LABELS = ["Women", "Men", "Unspecified"];

const GEOS: Record<string, { city: string; w: number }[]> = {
  northline: [
    { city: "Denver", w: 18 },
    { city: "Oslo", w: 14 },
    { city: "Vancouver", w: 13 },
    { city: "Seattle", w: 12 },
    { city: "Zurich", w: 11 },
    { city: "Reykjavík", w: 9 },
  ],
  glass: [
    { city: "Seoul", w: 20 },
    { city: "Paris", w: 16 },
    { city: "Los Angeles", w: 14 },
    { city: "London", w: 12 },
    { city: "Singapore", w: 10 },
    { city: "New York", w: 9 },
  ],
  circuit: [
    { city: "Austin", w: 16 },
    { city: "Bangalore", w: 15 },
    { city: "Berlin", w: 13 },
    { city: "San Francisco", w: 12 },
    { city: "Toronto", w: 11 },
    { city: "Tokyo", w: 10 },
  ],
  table: [
    { city: "Lagos", w: 22 },
    { city: "Mexico City", w: 14 },
    { city: "London", w: 12 },
    { city: "Melbourne", w: 11 },
    { city: "Mumbai", w: 10 },
    { city: "New York", w: 8 },
  ],
};

const INTERESTS: Record<string, { name: string; w: number }[]> = {
  northline: [
    { name: "Trail running", w: 22 },
    { name: "Alpine travel", w: 18 },
    { name: "Layering", w: 16 },
    { name: "Camping", w: 14 },
    { name: "Photography", w: 12 },
  ],
  glass: [
    { name: "Skincare routines", w: 24 },
    { name: "Texture", w: 16 },
    { name: "Quiet luxury", w: 14 },
    { name: "Apothecary", w: 12 },
    { name: "Travel kits", w: 10 },
  ],
  circuit: [
    { name: "Pocket hardware", w: 20 },
    { name: "Battery life", w: 16 },
    { name: "Keyboards", w: 12 },
    { name: "Commute audio", w: 12 },
    { name: "Repair", w: 10 },
  ],
  table: [
    { name: "Weeknight cooking", w: 22 },
    { name: "Markets", w: 18 },
    { name: "Hosting", w: 14 },
    { name: "Spice", w: 12 },
    { name: "Budget groceries", w: 12 },
  ],
};

const HEAT_BASE: number[][] = [
  [0.08, 0.18, 0.42, 0.58, 0.95, 0.72],
  [0.07, 0.16, 0.4, 0.6, 1, 0.74],
  [0.08, 0.2, 0.44, 0.62, 0.92, 0.7],
  [0.08, 0.22, 0.48, 0.66, 0.98, 0.76],
  [0.1, 0.2, 0.5, 0.74, 0.96, 0.82],
  [0.12, 0.3, 0.6, 0.8, 0.9, 0.78],
  [0.11, 0.28, 0.56, 0.72, 0.86, 0.7],
];

function heatShift(platform: Platform, block: number): number {
  if (platform === "tiktok") return 0.72 + block * 0.1;
  if (platform === "youtube") return block === 3 || block === 4 ? 1.28 : 0.88;
  if (platform === "instagram") return block >= 2 && block <= 4 ? 1.18 : 0.86;
  return block >= 2 && block <= 3 ? 1.24 : 0.82;
}

function normalize(values: number[]): number[] {
  const s = values.reduce((a, b) => a + b, 0) || 1;
  return values.map((v) => (v / s) * 100);
}

export type AudienceModel = {
  ages: { label: string; pct: number }[];
  genders: { label: string; pct: number }[];
  geos: { city: string; pct: number }[];
  interests: { name: string; pct: number }[];
  heat: number[][];
};

function audienceFor(campaignId: string, weights: Record<Platform, number>): AudienceModel {
  const safe = { ...weights };
  const weightSum = PLATFORMS.reduce((a, p) => a + safe[p], 0);
  if (weightSum <= 0) for (const p of PLATFORMS) safe[p] = 1;

  const ages = [0, 0, 0, 0, 0, 0];
  const genders = [0, 0, 0];
  for (const p of PLATFORMS) {
    const w = safe[p];
    AGE_BASE[p].forEach((v, i) => {
      ages[i] += v * w;
    });
    GENDER_BASE[p].forEach((v, i) => {
      genders[i] += v * w;
    });
  }
  const ageTilt = AGE_TILT[campaignId] ?? [1, 1, 1, 1, 1, 1];
  const genderTilt = GENDER_TILT[campaignId] ?? [1, 1, 1];
  const agePct = normalize(ages.map((v, i) => v * ageTilt[i]));
  const genderPct = normalize(genders.map((v, i) => v * genderTilt[i]));

  const geos = GEOS[campaignId] ?? [];
  const geoSum = geos.reduce((a, g) => a + g.w, 0) || 1;
  const interests = INTERESTS[campaignId] ?? [];
  const interestSum = interests.reduce((a, g) => a + g.w, 0) || 1;

  const heat = HEAT_BASE.map((row) => row.map(() => 0));
  for (const p of PLATFORMS) {
    const w = safe[p];
    for (let d = 0; d < 7; d++) {
      for (let b = 0; b < 6; b++) heat[d][b] += HEAT_BASE[d][b] * heatShift(p, b) * w;
    }
  }
  let max = 0;
  for (const row of heat) for (const v of row) if (v > max) max = v;
  if (max <= 0) max = 1;

  return {
    ages: AGE_LABELS.map((label, i) => ({ label, pct: agePct[i] })),
    genders: GENDER_LABELS.map((label, i) => ({ label, pct: genderPct[i] })),
    geos: geos.map((g) => ({ city: g.city, pct: (g.w / geoSum) * 100 })),
    interests: interests.map((g) => ({ name: g.name, pct: (g.w / interestSum) * 100 })),
    heat: heat.map((row) => row.map((v) => v / max)),
  };
}

export type SeriesRow = DayPoint & {
  engagements: number;
  viewsIdx: number;
  engIdx: number;
  postCount: number;
  postLabel: string;
};

export type PlatformSlice = {
  id: Platform;
  label: string;
  views: number;
  shares: number;
  saves: number;
  engagements: number;
  share: number;
  saveRate: number;
  shareRate: number;
};

export type Signal = {
  label: string;
  title: string;
  detail: string;
  postId?: string;
};

export type CreatorRow = {
  creator: Creator;
  fit: { score: number; why: string };
  totals: Totals;
  er: number;
  posts: number;
};

export type Snapshot = {
  campaign: Campaign;
  range: RangeKey;
  rangeLabel: string;
  days: number;
  platform: PlatformFilter;
  platformLabel: string;
  series: SeriesRow[];
  totals: Totals;
  prior: Totals;
  deltas: {
    views: number | null;
    shares: number | null;
    saves: number | null;
    follows: number | null;
    reach: number | null;
  };
  er: number;
  erDelta: number | null;
  platforms: PlatformSlice[];
  posts: Post[];
  postedViews: number;
  postedPct: number;
  alwaysPct: number;
  avgDailyReach: number;
  read: { headline: string; body: string };
  brief: string;
  signals: Signal[];
  creators: CreatorRow[];
  since: {
    views: number;
    engagements: number;
    er: number;
    cpm: number | null;
    cpe: number | null;
    progress: number;
  };
  audience: AudienceModel;
  response: string;
};

function postTotals(posts: Post[]): Totals {
  const t = blank("1970-01-01");
  for (const p of posts) {
    t.views += p.views;
    t.likes += p.likes;
    t.comments += p.comments;
    t.shares += p.shares;
    t.saves += p.saves;
    t.reach += p.reach;
    t.follows += p.follows;
  }
  return { ...t, engagements: engagementsOf(t) };
}

function withIndex(points: DayPoint[], posts: Post[]): SeriesRow[] {
  const eng = points.map((p) => engagementsOf(p));
  const n = points.length || 1;
  const vAvg = points.reduce((a, p) => a + p.views, 0) / n || 1;
  const eAvg = eng.reduce((a, v) => a + v, 0) / n || 1;
  const byDate = new Map<string, Post[]>();
  for (const post of posts) {
    const list = byDate.get(post.date) ?? [];
    list.push(post);
    byDate.set(post.date, list);
  }
  return points.map((p, i) => {
    const dayPosts = byDate.get(p.date) ?? [];
    return {
      ...p,
      engagements: eng[i],
      viewsIdx: (p.views / vAvg) * 100,
      engIdx: (eng[i] / eAvg) * 100,
      postCount: dayPosts.length,
      postLabel: dayPosts.map((item) => item.title).join(" · "),
    };
  });
}

export function computeSnapshot(campaignId: string, range: RangeKey, platform: PlatformFilter): Snapshot {
  const campaign = CAMPAIGNS.find((c) => c.id === campaignId) ?? CAMPAIGNS[0];
  const meta = RANGES.find((r) => r.id === range) ?? RANGES[1];
  const fullSeries = getSeries(campaign.id, platform);
  const window = fullSeries.slice(-meta.days);
  const priorPoints = fullSeries.slice(-meta.days * 2, -meta.days);
  const totals = sumPoints(window);
  const prior = sumPoints(priorPoints);
  const dateSet = new Set(window.map((p) => p.date));
  const posts = POSTS.filter(
    (p) => p.campaignId === campaign.id && dateSet.has(p.date) && (platform === "all" || p.platform === platform),
  ).sort((a, b) => (a.date < b.date ? 1 : -1));
  const posted = postTotals(posts);
  const postedPct = totals.views > 0 ? (posted.views / totals.views) * 100 : 0;
  const alwaysPct = Math.max(0, 100 - postedPct);
  const er = rate(totals.engagements, totals.views);
  const priorEr = rate(prior.engagements, prior.views);
  const erDelta = prior.views > 0 ? er - priorEr : null;
  const avgDailyReach = totals.reach / (meta.days || 1);

  const platformTotals = PLATFORMS.map((id) => {
    const slice = sumPoints(getSeries(campaign.id, id).slice(-meta.days));
    return { id, slice };
  });
  const viewPool = platformTotals.reduce((a, p) => a + p.slice.views, 0);
  const platforms: PlatformSlice[] = platformTotals.map(({ id, slice }) => ({
    id,
    label: PLATFORM_LABEL[id],
    views: slice.views,
    shares: slice.shares,
    saves: slice.saves,
    engagements: slice.engagements,
    share: viewPool > 0 ? (slice.views / viewPool) * 100 : 0,
    saveRate: rate(slice.saves, slice.views),
    shareRate: rate(slice.shares, slice.views),
  }));

  const trailing = PLATFORMS.map((id) => sumPoints(getSeries(campaign.id, id).slice(-90)));
  const weights = {} as Record<Platform, number>;
  PLATFORMS.forEach((id, i) => {
    weights[id] = platform === "all" ? trailing[i].views : platform === id ? 1 : 0;
  });
  const audience = audienceFor(campaign.id, weights);

  const rosterIds = [
    ...new Set(
      POSTS.filter((p) => p.campaignId === campaign.id && (platform === "all" || p.platform === platform)).map(
        (p) => p.creatorId,
      ),
    ),
  ];
  const creators: CreatorRow[] = rosterIds
    .map((id) => creatorById(id))
    .filter((c): c is Creator => Boolean(c))
    .map((creator) => {
      const mine = posts.filter((p) => p.creatorId === creator.id);
      const t = postTotals(mine);
      return {
        creator,
        fit: FITS[`${campaign.id}:${creator.id}`] ?? { score: 0, why: "No fit note on file." },
        totals: t,
        er: rate(t.engagements, t.views),
        posts: mine.length,
      };
    });

  const sincePoints = getSeries(campaign.id, "all").filter((p) => p.date >= campaign.start);
  const sinceTotals = sumPoints(sincePoints);
  const sinceEr = rate(sinceTotals.engagements, sinceTotals.views);
  const cpm = sinceTotals.views > 0 ? campaign.spent / (sinceTotals.views / 1000) : null;
  const cpe = sinceTotals.engagements > 0 ? campaign.spent / sinceTotals.engagements : null;

  const leader = [...platforms].sort((a, b) => b.views - a.views)[0];
  const saver = [...platforms].filter((p) => p.views > 0).sort((a, b) => b.saveRate - a.saveRate)[0];
  const ahead = er >= campaign.benchmarkEr;
  const lineWord = ahead ? "clears" : "misses";
  const cat = campaign.category.toLowerCase();
  const headline =
    totals.views <= 0
      ? "This window is quiet."
      : platform === "all"
        ? `${leader?.label ?? "The mix"} carries the reach. The rate ${lineWord} the ${cat} line.`
        : `${PLATFORM_LABEL[platform]} ${lineWord} the ${cat} line.`;

  const top = [...posts].sort((a, b) => b.views - a.views)[0];
  const viewDelta = deltaPct(totals.views, prior.views);
  const deltaSentence =
    viewDelta === null
      ? "There is no full prior window to compare."
      : `Views are ${viewDelta >= 0 ? "up" : "down"} ${Math.abs(viewDelta).toFixed(1)}% on the previous ${meta.days} days.`;
  const who = top ? creatorById(top.creatorId)?.name : undefined;
  const pieceSentence = top
    ? `The largest piece is ${who ?? "a creator"}'s "${top.title}" on ${PLATFORM_LABEL[top.platform]}.`
    : "No posted piece falls in this window. What you are seeing is always-on.";
  const saveSentence =
    saver && platform === "all" && saver.id !== leader?.id
      ? `${saver.label} is where people keep the work, at a ${saver.saveRate.toFixed(1)}% save rate.`
      : `Saves are ${rate(totals.saves, totals.views).toFixed(1)}% of views. Shares are ${rate(totals.shares, totals.views).toFixed(1)}%.`;
  const mixSentence =
    platform === "all" && leader
      ? `${leader.label} is ${leader.share.toFixed(0)}% of views.`
      : `Filtered to ${PLATFORM_LABEL[platform]}.`;
  const body =
    totals.views <= 0
      ? "Nothing landed for this campaign and platform. Open the range, or switch platforms."
      : `${compact(totals.views)} views and ${compact(totals.engagements)} engagements, a ${er.toFixed(1)}% rate against a ${campaign.benchmarkEr.toFixed(1)}% ${cat} line. ${mixSentence} ${saveSentence} Posted work is ${postedPct.toFixed(0)}% of views; the rest is always-on. ${pieceSentence} ${deltaSentence}`;

  const saveRate = rate(totals.saves, totals.views);
  const shareRate = rate(totals.shares, totals.views);
  const response =
    totals.views <= 0
      ? "No response to read in this window."
      : saveRate >= shareRate
        ? `People are keeping this more than passing it on — ${saveRate.toFixed(1)}% saved, ${shareRate.toFixed(1)}% shared.`
        : `People are passing this on more than keeping it — ${shareRate.toFixed(1)}% shared, ${saveRate.toFixed(1)}% saved.`;

  const signals: Signal[] = [];
  if (top) {
    const shareOfPosted = posted.views > 0 ? (top.views / posted.views) * 100 : 0;
    signals.push({
      label: "Largest piece",
      title: top.title,
      detail: `${who ?? "Creator"} · ${PLATFORM_LABEL[top.platform]} · ${compact(top.views)} views · ${shareOfPosted.toFixed(0)}% of posted views`,
      postId: top.id,
    });
  }
  const savePick =
    [...posts].filter((p) => p.views >= 100000).sort((a, b) => b.saves / b.views - a.saves / a.views)[0] ??
    [...posts].sort((a, b) => b.saves / Math.max(1, b.views) - a.saves / Math.max(1, a.views))[0];
  if (savePick && savePick.id !== top?.id) {
    signals.push({
      label: "Kept",
      title: savePick.title,
      detail: `${rate(savePick.saves, savePick.views).toFixed(1)}% save rate · ${creatorById(savePick.creatorId)?.name ?? "Creator"} · ${PLATFORM_LABEL[savePick.platform]}`,
      postId: savePick.id,
    });
  }
  const shareLead = [...platforms].filter((p) => p.views > 0).sort((a, b) => b.shareRate - a.shareRate)[0];
  if (shareLead) {
    signals.push({
      label: "Passed along",
      title: shareLead.label,
      detail: `${shareLead.shareRate.toFixed(1)}% of its views were shared · ${compact(shareLead.shares)} shares`,
    });
  }
  const loudest = [...window].sort((a, b) => b.views - a.views)[0];
  if (signals.length < 3 && loudest) {
    signals.push({
      label: "Loudest day",
      title: loudest.label,
      detail: `${compact(loudest.views)} views across the filter`,
    });
  }

  const lines = [
    `Chorus brief`,
    `${campaign.name} · ${campaign.client} · ${campaign.category}`,
    `${meta.label} · ${PLATFORM_LABEL[platform]} · as of ${AS_OF_LABEL}`,
    ``,
    `Views            ${compact(totals.views)}    ${viewDelta === null ? "—" : `${viewDelta >= 0 ? "+" : "−"}${Math.abs(viewDelta).toFixed(1)}% vs prior`}`,
    `Shares           ${compact(totals.shares)}`,
    `Engagement       ${er.toFixed(1)}%    category line ${campaign.benchmarkEr.toFixed(1)}%`,
    `Saves            ${compact(totals.saves)}`,
    `New followers    ${compact(totals.follows)}`,
    `Avg daily reach  ${compact(avgDailyReach)}`,
    ``,
    headline,
    body,
    ``,
    `Posted ${postedPct.toFixed(0)}% · Always-on ${alwaysPct.toFixed(0)}%`,
    ``,
    `Largest pieces`,
    ...[...posts]
      .sort((a, b) => b.views - a.views)
      .slice(0, 3)
      .map((p, i) => `${i + 1}. ${p.title} — ${creatorById(p.creatorId)?.name ?? ""} · ${PLATFORM_LABEL[p.platform]} · ${full(p.views)} views`),
  ];

  return {
    campaign,
    range,
    rangeLabel: meta.label,
    days: meta.days,
    platform,
    platformLabel: PLATFORM_LABEL[platform],
    series: withIndex(window, posts),
    totals,
    prior,
    deltas: {
      views: deltaPct(totals.views, prior.views),
      shares: deltaPct(totals.shares, prior.shares),
      saves: deltaPct(totals.saves, prior.saves),
      follows: deltaPct(totals.follows, prior.follows),
      reach: deltaPct(avgDailyReach, prior.reach / (meta.days || 1)),
    },
    er,
    erDelta,
    platforms,
    posts,
    postedViews: posted.views,
    postedPct,
    alwaysPct,
    avgDailyReach,
    read: { headline, body },
    brief: lines.join("\n"),
    signals: signals.slice(0, 3),
    creators,
    since: {
      views: sinceTotals.views,
      engagements: sinceTotals.engagements,
      er: sinceEr,
      cpm,
      cpe,
      progress: campaign.goalViews > 0 ? (sinceTotals.views / campaign.goalViews) * 100 : 0,
    },
    audience,
    response,
  };
}
