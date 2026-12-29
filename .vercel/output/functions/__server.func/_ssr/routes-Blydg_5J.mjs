import { i as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Share2, c as Copy, d as Bookmark, l as ChevronDown, n as Users, o as Percent, r as UserPlus, s as Eye, t as X, u as Check } from "../_libs/lucide-react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { a as CartesianGrid, c as Tooltip, i as Line, n as YAxis, o as ReferenceDot, r as XAxis, s as ResponsiveContainer, t as LineChart } from "../_libs/recharts+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-Blydg_5J.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function compact(n) {
	const sign = n < 0 ? "−" : "";
	const v = Math.abs(n);
	if (v >= 1e9) return sign + trim(v / 1e9) + "B";
	if (v >= 1e6) return sign + trim(v / 1e6) + "M";
	if (v >= 1e4) return sign + trim(v / 1e3) + "K";
	if (v >= 1e3) return sign + trim(v / 1e3) + "K";
	return sign + Math.round(v).toLocaleString("en-US");
}
function trim(n) {
	if (n >= 100) return n.toFixed(0);
	if (n >= 10) return n.toFixed(1).replace(/\.0$/, "");
	return n.toFixed(1).replace(/\.0$/, "");
}
function full(n) {
	return Math.round(n).toLocaleString("en-US");
}
function money(n) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		maximumFractionDigits: n < 100 ? 2 : 0
	}).format(n);
}
function deltaPct(current, prev) {
	if (prev <= 0 || !Number.isFinite(prev)) return null;
	return (current - prev) / prev * 100;
}
function rate(part, whole) {
	if (whole <= 0) return 0;
	return part / whole * 100;
}
var AS_OF_LABEL = "Dec 24, 2026";
var AS_OF_UTC = Date.UTC(2026, 11, 24);
var HISTORY = 180;
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
var PLATFORMS = [
	"instagram",
	"tiktok",
	"youtube",
	"x"
];
var PLATFORM_LABEL = {
	all: "All platforms",
	instagram: "Instagram",
	tiktok: "TikTok",
	youtube: "YouTube",
	x: "X"
};
var RANGES = [
	{
		id: "7d",
		days: 7,
		label: "7 days",
		short: "7d"
	},
	{
		id: "28d",
		days: 28,
		label: "28 days",
		short: "28d"
	},
	{
		id: "90d",
		days: 90,
		label: "90 days",
		short: "90d"
	}
];
var CAMPAIGNS = [
	{
		id: "northline",
		name: "Northline Winter",
		client: "Northline",
		category: "Outdoor",
		benchmarkEr: 3.2,
		status: "Live",
		brief: "Cold-weather kit, filmed where the weather does the selling.",
		budget: 24e4,
		spent: 168400,
		start: "2026-10-06",
		end: "2026-12-31",
		goalViews: 2e7
	},
	{
		id: "glass",
		name: "Glass & Grain",
		client: "Glass & Grain",
		category: "Beauty",
		benchmarkEr: 4.6,
		status: "Live",
		brief: "Texture-first skincare. Saves matter more than a spike.",
		budget: 18e4,
		spent: 121e3,
		start: "2026-10-20",
		end: "2027-01-15",
		goalViews: 14e6
	},
	{
		id: "circuit",
		name: "Circuit Drop",
		client: "Circuit",
		category: "Tech",
		benchmarkEr: 2.4,
		status: "Wrapped",
		brief: "A pocket device, explained by someone who actually kept it.",
		budget: 96e3,
		spent: 96e3,
		start: "2026-09-15",
		end: "2026-12-20",
		goalViews: 8e6
	},
	{
		id: "table",
		name: "Table for Twelve",
		client: "Table for Twelve",
		category: "Food",
		benchmarkEr: 5,
		status: "Seeding",
		brief: "One cook, a real grocery bill, twelve seats.",
		budget: 64e3,
		spent: 18400,
		start: "2026-12-10",
		end: "2027-02-28",
		goalViews: 2e6
	}
];
var CREATORS = [
	{
		id: "mira",
		name: "Mira Chen",
		handle: "@mira.chen",
		lane: "Skin and daylight",
		base: "Seoul"
	},
	{
		id: "jonah",
		name: "Jonah Hale",
		handle: "@jonahhale",
		lane: "Field and gear",
		base: "Boulder"
	},
	{
		id: "asha",
		name: "Asha Okonkwo",
		handle: "@asha.cooks",
		lane: "Food, plainly",
		base: "Lagos"
	},
	{
		id: "leo",
		name: "Leo Park",
		handle: "@leopark",
		lane: "Specs, translated",
		base: "Austin"
	},
	{
		id: "sable",
		name: "Sable Voss",
		handle: "@sablevoss",
		lane: "Editorial beauty",
		base: "Paris"
	},
	{
		id: "nico",
		name: "Nico Alvarez",
		handle: "@nico.moves",
		lane: "Training, outside",
		base: "Mexico City"
	}
];
var FITS = {
	"northline:jonah": {
		score: 94,
		why: "Field credibility. The long films are where the kit gets trusted."
	},
	"northline:nico": {
		score: 88,
		why: "Pace and pockets. The shorts make the product obvious in a single motion."
	},
	"northline:mira": {
		score: 71,
		why: "Beautiful, slightly off-brief. Light outperforms the product detail."
	},
	"glass:mira": {
		score: 91,
		why: "The lane she already owns. The save rate is the tell."
	},
	"glass:sable": {
		score: 93,
		why: "Editorial, and the comments still ask where to buy."
	},
	"glass:asha": {
		score: 76,
		why: "Food fame in a bathroom mirror. The market film is the one that fits."
	},
	"circuit:leo": {
		score: 96,
		why: "He translates a spec sheet without talking down. Threads carry the shares."
	},
	"circuit:jonah": {
		score: 64,
		why: "A useful skeptic. Thin overlap with the person who actually buys it."
	},
	"table:asha": {
		score: 90,
		why: "The room trusts her with a grocery bill. That is the whole brief."
	}
};
function isoDaysAgo(daysAgo) {
	const d = new Date(AS_OF_UTC);
	d.setUTCDate(d.getUTCDate() - daysAgo);
	return d.toISOString().slice(0, 10);
}
function shortDate(iso) {
	const [, m, day] = iso.split("-");
	return `${MONTHS[Number(m) - 1]} ${Number(day)}`;
}
function longDate(iso) {
	const [y, m, day] = iso.split("-");
	return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
}
function engagementsOf(p) {
	return p.likes + p.comments + p.shares + p.saves;
}
var postSeq = 0;
function piece(daysAgo, campaignId, creatorId, platform, format, title, caption, views, likes, comments, shares, saves, reach, follows) {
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
		follows
	};
}
var POSTS = [
	piece(1, "northline", "mira", "instagram", "Reel", "First light on the shell", "Dawn on the ridge, shell zipped, no voiceover.", 64e4, 42e3, 1900, 9800, 24600, 41e4, 8200),
	piece(3, "northline", "jonah", "youtube", "Long", "The ridge that eats gloves", "One route, timed, with the kit weighed before and after.", 184e4, 46e3, 6200, 18400, 22100, 98e4, 14600),
	piece(4, "northline", "nico", "tiktok", "Short", "Four layers, one pocket", "Getting dressed in the wind, in under a minute.", 212e4, 168e3, 4100, 62e3, 18600, 14e5, 22100),
	piece(11, "northline", "jonah", "instagram", "Carousel", "What actually froze", "A ten-frame account of the night the zipper mattered.", 51e4, 28e3, 1400, 4200, 31e3, 34e4, 3900),
	piece(16, "northline", "nico", "tiktok", "Short", "Steep hour", "Hill repeats with the shell on. No gym.", 156e4, 121e3, 3600, 44e3, 9800, 102e4, 15400),
	piece(22, "northline", "mira", "tiktok", "Short", "Hands, not faces", "Close work on cuffs, breath, and the color of the light.", 87e4, 64e3, 2100, 19e3, 14200, 56e4, 7600),
	piece(34, "northline", "jonah", "youtube", "Long", "Kit, weighed", "Every gram, named, on a table in the mudroom.", 124e4, 31e3, 4800, 11200, 15600, 72e4, 9800),
	piece(52, "northline", "nico", "instagram", "Reel", "Basecamp breakfast", "Stove, coffee, the shell used as a seat.", 38e4, 19e3, 900, 2100, 8700, 25e4, 1600),
	piece(70, "northline", "mira", "instagram", "Carousel", "Layer map", "A quiet diagram of what goes under the shell.", 29e4, 15e3, 700, 1600, 18400, 19e4, 1200),
	piece(2, "glass", "sable", "instagram", "Reel", "Glass skin, real weather", "No filter, wind on the Seine, product only at the end.", 132e4, 98e3, 5400, 21e3, 86e3, 89e4, 18400),
	piece(5, "glass", "asha", "tiktok", "Short", "Grain, then glow", "Market spices on the counter, then the serum, same hands.", 98e4, 86e3, 3200, 28e3, 21e3, 64e4, 9200),
	piece(6, "glass", "mira", "instagram", "Carousel", "The three textures", "Oil, cream, mist. Saved more than it was shared.", 76e4, 54e3, 2600, 9800, 62e3, 51e4, 7400),
	piece(14, "glass", "sable", "instagram", "Reel", "No filter, north light", "A window in the 11th, twenty seconds, one product.", 89e4, 61e3, 3100, 12400, 54e3, 6e5, 8100),
	piece(19, "glass", "asha", "tiktok", "Short", "Market run, bare face", "Lagos morning, grocery first, mirror second.", 154e4, 132e3, 4800, 41e3, 24600, 98e4, 12800),
	piece(27, "glass", "mira", "tiktok", "Short", "Routine in a train window", "Seoul to Busan, the whole routine in the glass.", 64e4, 48e3, 1700, 14200, 16800, 42e4, 4300),
	piece(41, "glass", "sable", "youtube", "Long", "A morning, uncut", "Forty minutes, almost no cuts, the order she actually uses.", 42e4, 14e3, 2900, 6100, 9800, 26e4, 5100),
	piece(63, "glass", "asha", "instagram", "Reel", "Oil, salt, serum", "Cooking oil and face oil, deliberately confused, then not.", 31e4, 22e3, 980, 2400, 18600, 21e4, 1900),
	piece(0, "circuit", "leo", "x", "Thread", "The spec sheet, translated", "Twelve posts. What the numbers mean on a Tuesday commute.", 186e3, 4200, 980, 6400, 420, 14e4, 860),
	piece(2, "circuit", "leo", "youtube", "Long", "Unbox, then a week of use", "The unbox is four minutes. The week is the rest.", 96e4, 28e3, 4100, 8600, 12400, 54e4, 11200),
	piece(9, "circuit", "jonah", "youtube", "Long", "Does it survive a trail?", "Pocket device, mud, cold hands, an honest no on one feature.", 54e4, 16e3, 2200, 4800, 6100, 31e4, 3900),
	piece(18, "circuit", "leo", "x", "Thread", "Five things the keynote skipped", "Battery curve, repair, and the button you will hate.", 24e4, 6100, 1400, 9800, 510, 18e4, 1200),
	piece(24, "circuit", "leo", "instagram", "Reel", "Desk, then pocket", "One device, two rooms, no music under the demo.", 21e4, 9800, 640, 1600, 4200, 14e4, 780),
	piece(45, "circuit", "leo", "youtube", "Long", "Battery, honestly", "A full drain, screen-on, the way a person actually uses it.", 78e4, 21e3, 3600, 7200, 9800, 45e4, 8400),
	piece(1, "table", "asha", "tiktok", "Short", "Twelve seats, one pot", "The pot is the guest list. No styling, real portions.", 42e4, 36e3, 1600, 9800, 7400, 28e4, 3100),
	piece(8, "table", "asha", "instagram", "Carousel", "The grocery, priced", "Every line of the receipt, then what it fed.", 18e4, 12e3, 540, 980, 8600, 12e4, 640),
	piece(15, "table", "asha", "tiktok", "Short", "Salt late", "The moment the stew turned. She says when, not why.", 26e4, 21e3, 880, 5400, 3100, 17e4, 1400)
];
var BASE_VIEWS = {
	northline: {
		instagram: 36e3,
		tiktok: 68e3,
		youtube: 22e3,
		x: 5400
	},
	glass: {
		instagram: 52e3,
		tiktok: 39e3,
		youtube: 7400,
		x: 3600
	},
	circuit: {
		instagram: 11e3,
		tiktok: 8600,
		youtube: 29e3,
		x: 12500
	},
	table: {
		instagram: 7200,
		tiktok: 14e3,
		youtube: 1800,
		x: 420
	}
};
var ORGANIC = {
	instagram: {
		likes: .028,
		comments: .0018,
		shares: .0036,
		saves: .0094,
		reach: .68,
		follows: .0011
	},
	tiktok: {
		likes: .032,
		comments: .0016,
		shares: .0081,
		saves: .003,
		reach: .74,
		follows: .0014
	},
	youtube: {
		likes: .015,
		comments: .0026,
		shares: .0032,
		saves: .0044,
		reach: .62,
		follows: .002
	},
	x: {
		likes: .018,
		comments: .0022,
		shares: .01,
		saves: .0012,
		reach: .8,
		follows: 6e-4
	}
};
function hash(s) {
	let h = 0;
	for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) >>> 0;
	return h / 1e3;
}
function blank(date) {
	return {
		date,
		label: shortDate(date),
		views: 0,
		likes: 0,
		comments: 0,
		shares: 0,
		saves: 0,
		reach: 0,
		follows: 0
	};
}
var DATES = Array.from({ length: HISTORY }, (_, i) => isoDaysAgo(179 - i));
function organicViews(base, index, seed, weekend, platform) {
	const wobble = 1 + Math.sin(index * .33 + seed) * .12 + Math.sin(index * .07 + seed * 2) * .06;
	let weekendMul = 1;
	if (weekend) weekendMul = platform === "youtube" ? 1.08 : platform === "x" ? 1.04 : 1.16;
	return Math.max(0, Math.round(base * wobble * weekendMul));
}
var seriesMap = /* @__PURE__ */ new Map();
for (const campaign of CAMPAIGNS) for (const platform of PLATFORMS) {
	const seed = hash(campaign.id + platform);
	const points = DATES.map((date, index) => {
		const dow = (/* @__PURE__ */ new Date(`${date}T00:00:00Z`)).getUTCDay();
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
			follows: Math.round(views * m.follows)
		};
	});
	seriesMap.set(`${campaign.id}:${platform}`, points);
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
function addInto(target, source) {
	target.views += source.views;
	target.likes += source.likes;
	target.comments += source.comments;
	target.shares += source.shares;
	target.saves += source.saves;
	target.reach += source.reach;
	target.follows += source.follows;
}
function getSeries(campaignId, platform) {
	if (platform !== "all") return seriesMap.get(`${campaignId}:${platform}`) ?? [];
	const lists = PLATFORMS.map((p) => seriesMap.get(`${campaignId}:${p}`) ?? []);
	if (!lists[0]?.length) return [];
	return lists[0].map((_, i) => {
		const acc = blank(lists[0][i].date);
		for (const list of lists) addInto(acc, list[i]);
		return acc;
	});
}
function sumPoints(points) {
	const t = blank("1970-01-01");
	for (const p of points) addInto(t, p);
	return {
		...t,
		engagements: engagementsOf(t)
	};
}
function creatorById(id) {
	return CREATORS.find((c) => c.id === id);
}
var AGE_LABELS = [
	"13–17",
	"18–24",
	"25–34",
	"35–44",
	"45–54",
	"55+"
];
var AGE_BASE = {
	instagram: [
		6,
		22,
		34,
		22,
		11,
		5
	],
	tiktok: [
		14,
		38,
		28,
		12,
		5,
		3
	],
	youtube: [
		8,
		18,
		30,
		24,
		13,
		7
	],
	x: [
		3,
		16,
		36,
		26,
		13,
		6
	]
};
var AGE_TILT = {
	northline: [
		.5,
		.75,
		1.05,
		1.35,
		1.25,
		1.15
	],
	glass: [
		.6,
		1.25,
		1.3,
		.9,
		.65,
		.45
	],
	circuit: [
		.45,
		.95,
		1.4,
		1.25,
		.8,
		.5
	],
	table: [
		.7,
		1.35,
		1.2,
		.85,
		.6,
		.45
	]
};
var GENDER_BASE = {
	instagram: [
		58,
		36,
		6
	],
	tiktok: [
		52,
		42,
		6
	],
	youtube: [
		34,
		60,
		6
	],
	x: [
		28,
		66,
		6
	]
};
var GENDER_TILT = {
	northline: [
		.85,
		1.2,
		1
	],
	glass: [
		1.35,
		.7,
		1
	],
	circuit: [
		.7,
		1.3,
		1
	],
	table: [
		1.15,
		.9,
		1
	]
};
var GENDER_LABELS = [
	"Women",
	"Men",
	"Unspecified"
];
var GEOS = {
	northline: [
		{
			city: "Denver",
			w: 18
		},
		{
			city: "Oslo",
			w: 14
		},
		{
			city: "Vancouver",
			w: 13
		},
		{
			city: "Seattle",
			w: 12
		},
		{
			city: "Zurich",
			w: 11
		},
		{
			city: "Reykjavík",
			w: 9
		}
	],
	glass: [
		{
			city: "Seoul",
			w: 20
		},
		{
			city: "Paris",
			w: 16
		},
		{
			city: "Los Angeles",
			w: 14
		},
		{
			city: "London",
			w: 12
		},
		{
			city: "Singapore",
			w: 10
		},
		{
			city: "New York",
			w: 9
		}
	],
	circuit: [
		{
			city: "Austin",
			w: 16
		},
		{
			city: "Bangalore",
			w: 15
		},
		{
			city: "Berlin",
			w: 13
		},
		{
			city: "San Francisco",
			w: 12
		},
		{
			city: "Toronto",
			w: 11
		},
		{
			city: "Tokyo",
			w: 10
		}
	],
	table: [
		{
			city: "Lagos",
			w: 22
		},
		{
			city: "Mexico City",
			w: 14
		},
		{
			city: "London",
			w: 12
		},
		{
			city: "Melbourne",
			w: 11
		},
		{
			city: "Mumbai",
			w: 10
		},
		{
			city: "New York",
			w: 8
		}
	]
};
var INTERESTS = {
	northline: [
		{
			name: "Trail running",
			w: 22
		},
		{
			name: "Alpine travel",
			w: 18
		},
		{
			name: "Layering",
			w: 16
		},
		{
			name: "Camping",
			w: 14
		},
		{
			name: "Photography",
			w: 12
		}
	],
	glass: [
		{
			name: "Skincare routines",
			w: 24
		},
		{
			name: "Texture",
			w: 16
		},
		{
			name: "Quiet luxury",
			w: 14
		},
		{
			name: "Apothecary",
			w: 12
		},
		{
			name: "Travel kits",
			w: 10
		}
	],
	circuit: [
		{
			name: "Pocket hardware",
			w: 20
		},
		{
			name: "Battery life",
			w: 16
		},
		{
			name: "Keyboards",
			w: 12
		},
		{
			name: "Commute audio",
			w: 12
		},
		{
			name: "Repair",
			w: 10
		}
	],
	table: [
		{
			name: "Weeknight cooking",
			w: 22
		},
		{
			name: "Markets",
			w: 18
		},
		{
			name: "Hosting",
			w: 14
		},
		{
			name: "Spice",
			w: 12
		},
		{
			name: "Budget groceries",
			w: 12
		}
	]
};
var HEAT_BASE = [
	[
		.08,
		.18,
		.42,
		.58,
		.95,
		.72
	],
	[
		.07,
		.16,
		.4,
		.6,
		1,
		.74
	],
	[
		.08,
		.2,
		.44,
		.62,
		.92,
		.7
	],
	[
		.08,
		.22,
		.48,
		.66,
		.98,
		.76
	],
	[
		.1,
		.2,
		.5,
		.74,
		.96,
		.82
	],
	[
		.12,
		.3,
		.6,
		.8,
		.9,
		.78
	],
	[
		.11,
		.28,
		.56,
		.72,
		.86,
		.7
	]
];
function heatShift(platform, block) {
	if (platform === "tiktok") return .72 + block * .1;
	if (platform === "youtube") return block === 3 || block === 4 ? 1.28 : .88;
	if (platform === "instagram") return block >= 2 && block <= 4 ? 1.18 : .86;
	return block >= 2 && block <= 3 ? 1.24 : .82;
}
function normalize(values) {
	const s = values.reduce((a, b) => a + b, 0) || 1;
	return values.map((v) => v / s * 100);
}
function audienceFor(campaignId, weights) {
	const safe = { ...weights };
	if (PLATFORMS.reduce((a, p) => a + safe[p], 0) <= 0) for (const p of PLATFORMS) safe[p] = 1;
	const ages = [
		0,
		0,
		0,
		0,
		0,
		0
	];
	const genders = [
		0,
		0,
		0
	];
	for (const p of PLATFORMS) {
		const w = safe[p];
		AGE_BASE[p].forEach((v, i) => {
			ages[i] += v * w;
		});
		GENDER_BASE[p].forEach((v, i) => {
			genders[i] += v * w;
		});
	}
	const ageTilt = AGE_TILT[campaignId] ?? [
		1,
		1,
		1,
		1,
		1,
		1
	];
	const genderTilt = GENDER_TILT[campaignId] ?? [
		1,
		1,
		1
	];
	const agePct = normalize(ages.map((v, i) => v * ageTilt[i]));
	const genderPct = normalize(genders.map((v, i) => v * genderTilt[i]));
	const geos = GEOS[campaignId] ?? [];
	const geoSum = geos.reduce((a, g) => a + g.w, 0) || 1;
	const interests = INTERESTS[campaignId] ?? [];
	const interestSum = interests.reduce((a, g) => a + g.w, 0) || 1;
	const heat = HEAT_BASE.map((row) => row.map(() => 0));
	for (const p of PLATFORMS) {
		const w = safe[p];
		for (let d = 0; d < 7; d++) for (let b = 0; b < 6; b++) heat[d][b] += HEAT_BASE[d][b] * heatShift(p, b) * w;
	}
	let max = 0;
	for (const row of heat) for (const v of row) if (v > max) max = v;
	if (max <= 0) max = 1;
	return {
		ages: AGE_LABELS.map((label, i) => ({
			label,
			pct: agePct[i]
		})),
		genders: GENDER_LABELS.map((label, i) => ({
			label,
			pct: genderPct[i]
		})),
		geos: geos.map((g) => ({
			city: g.city,
			pct: g.w / geoSum * 100
		})),
		interests: interests.map((g) => ({
			name: g.name,
			pct: g.w / interestSum * 100
		})),
		heat: heat.map((row) => row.map((v) => v / max))
	};
}
function postTotals(posts) {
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
	return {
		...t,
		engagements: engagementsOf(t)
	};
}
function withIndex(points, posts) {
	const eng = points.map((p) => engagementsOf(p));
	const n = points.length || 1;
	const vAvg = points.reduce((a, p) => a + p.views, 0) / n || 1;
	const eAvg = eng.reduce((a, v) => a + v, 0) / n || 1;
	const byDate = /* @__PURE__ */ new Map();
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
			viewsIdx: p.views / vAvg * 100,
			engIdx: eng[i] / eAvg * 100,
			postCount: dayPosts.length,
			postLabel: dayPosts.map((item) => item.title).join(" · ")
		};
	});
}
function computeSnapshot(campaignId, range, platform) {
	const campaign = CAMPAIGNS.find((c) => c.id === campaignId) ?? CAMPAIGNS[0];
	const meta = RANGES.find((r) => r.id === range) ?? RANGES[1];
	const fullSeries = getSeries(campaign.id, platform);
	const window = fullSeries.slice(-meta.days);
	const priorPoints = fullSeries.slice(-meta.days * 2, -meta.days);
	const totals = sumPoints(window);
	const prior = sumPoints(priorPoints);
	const dateSet = new Set(window.map((p) => p.date));
	const posts = POSTS.filter((p) => p.campaignId === campaign.id && dateSet.has(p.date) && (platform === "all" || p.platform === platform)).sort((a, b) => a.date < b.date ? 1 : -1);
	const posted = postTotals(posts);
	const postedPct = totals.views > 0 ? posted.views / totals.views * 100 : 0;
	const alwaysPct = Math.max(0, 100 - postedPct);
	const er = rate(totals.engagements, totals.views);
	const priorEr = rate(prior.engagements, prior.views);
	const erDelta = prior.views > 0 ? er - priorEr : null;
	const avgDailyReach = totals.reach / (meta.days || 1);
	const platformTotals = PLATFORMS.map((id) => {
		return {
			id,
			slice: sumPoints(getSeries(campaign.id, id).slice(-meta.days))
		};
	});
	const viewPool = platformTotals.reduce((a, p) => a + p.slice.views, 0);
	const platforms = platformTotals.map(({ id, slice }) => ({
		id,
		label: PLATFORM_LABEL[id],
		views: slice.views,
		shares: slice.shares,
		saves: slice.saves,
		engagements: slice.engagements,
		share: viewPool > 0 ? slice.views / viewPool * 100 : 0,
		saveRate: rate(slice.saves, slice.views),
		shareRate: rate(slice.shares, slice.views)
	}));
	const trailing = PLATFORMS.map((id) => sumPoints(getSeries(campaign.id, id).slice(-90)));
	const weights = {};
	PLATFORMS.forEach((id, i) => {
		weights[id] = platform === "all" ? trailing[i].views : platform === id ? 1 : 0;
	});
	const audience = audienceFor(campaign.id, weights);
	const creators = [...new Set(POSTS.filter((p) => p.campaignId === campaign.id && (platform === "all" || p.platform === platform)).map((p) => p.creatorId))].map((id) => creatorById(id)).filter((c) => Boolean(c)).map((creator) => {
		const mine = posts.filter((p) => p.creatorId === creator.id);
		const t = postTotals(mine);
		return {
			creator,
			fit: FITS[`${campaign.id}:${creator.id}`] ?? {
				score: 0,
				why: "No fit note on file."
			},
			totals: t,
			er: rate(t.engagements, t.views),
			posts: mine.length
		};
	});
	const sinceTotals = sumPoints(getSeries(campaign.id, "all").filter((p) => p.date >= campaign.start));
	const sinceEr = rate(sinceTotals.engagements, sinceTotals.views);
	const cpm = sinceTotals.views > 0 ? campaign.spent / (sinceTotals.views / 1e3) : null;
	const cpe = sinceTotals.engagements > 0 ? campaign.spent / sinceTotals.engagements : null;
	const leader = [...platforms].sort((a, b) => b.views - a.views)[0];
	const saver = [...platforms].filter((p) => p.views > 0).sort((a, b) => b.saveRate - a.saveRate)[0];
	const lineWord = er >= campaign.benchmarkEr ? "clears" : "misses";
	const cat = campaign.category.toLowerCase();
	const headline = totals.views <= 0 ? "This window is quiet." : platform === "all" ? `${leader?.label ?? "The mix"} carries the reach. The rate ${lineWord} the ${cat} line.` : `${PLATFORM_LABEL[platform]} ${lineWord} the ${cat} line.`;
	const top = [...posts].sort((a, b) => b.views - a.views)[0];
	const viewDelta = deltaPct(totals.views, prior.views);
	const deltaSentence = viewDelta === null ? "There is no full prior window to compare." : `Views are ${viewDelta >= 0 ? "up" : "down"} ${Math.abs(viewDelta).toFixed(1)}% on the previous ${meta.days} days.`;
	const who = top ? creatorById(top.creatorId)?.name : void 0;
	const pieceSentence = top ? `The largest piece is ${who ?? "a creator"}'s "${top.title}" on ${PLATFORM_LABEL[top.platform]}.` : "No posted piece falls in this window. What you are seeing is always-on.";
	const saveSentence = saver && platform === "all" && saver.id !== leader?.id ? `${saver.label} is where people keep the work, at a ${saver.saveRate.toFixed(1)}% save rate.` : `Saves are ${rate(totals.saves, totals.views).toFixed(1)}% of views. Shares are ${rate(totals.shares, totals.views).toFixed(1)}%.`;
	const mixSentence = platform === "all" && leader ? `${leader.label} is ${leader.share.toFixed(0)}% of views.` : `Filtered to ${PLATFORM_LABEL[platform]}.`;
	const body = totals.views <= 0 ? "Nothing landed for this campaign and platform. Open the range, or switch platforms." : `${compact(totals.views)} views and ${compact(totals.engagements)} engagements, a ${er.toFixed(1)}% rate against a ${campaign.benchmarkEr.toFixed(1)}% ${cat} line. ${mixSentence} ${saveSentence} Posted work is ${postedPct.toFixed(0)}% of views; the rest is always-on. ${pieceSentence} ${deltaSentence}`;
	const saveRate = rate(totals.saves, totals.views);
	const shareRate = rate(totals.shares, totals.views);
	const response = totals.views <= 0 ? "No response to read in this window." : saveRate >= shareRate ? `People are keeping this more than passing it on — ${saveRate.toFixed(1)}% saved, ${shareRate.toFixed(1)}% shared.` : `People are passing this on more than keeping it — ${shareRate.toFixed(1)}% shared, ${saveRate.toFixed(1)}% saved.`;
	const signals = [];
	if (top) {
		const shareOfPosted = posted.views > 0 ? top.views / posted.views * 100 : 0;
		signals.push({
			label: "Largest piece",
			title: top.title,
			detail: `${who ?? "Creator"} · ${PLATFORM_LABEL[top.platform]} · ${compact(top.views)} views · ${shareOfPosted.toFixed(0)}% of posted views`,
			postId: top.id
		});
	}
	const savePick = [...posts].filter((p) => p.views >= 1e5).sort((a, b) => b.saves / b.views - a.saves / a.views)[0] ?? [...posts].sort((a, b) => b.saves / Math.max(1, b.views) - a.saves / Math.max(1, a.views))[0];
	if (savePick && savePick.id !== top?.id) signals.push({
		label: "Kept",
		title: savePick.title,
		detail: `${rate(savePick.saves, savePick.views).toFixed(1)}% save rate · ${creatorById(savePick.creatorId)?.name ?? "Creator"} · ${PLATFORM_LABEL[savePick.platform]}`,
		postId: savePick.id
	});
	const shareLead = [...platforms].filter((p) => p.views > 0).sort((a, b) => b.shareRate - a.shareRate)[0];
	if (shareLead) signals.push({
		label: "Passed along",
		title: shareLead.label,
		detail: `${shareLead.shareRate.toFixed(1)}% of its views were shared · ${compact(shareLead.shares)} shares`
	});
	const loudest = [...window].sort((a, b) => b.views - a.views)[0];
	if (signals.length < 3 && loudest) signals.push({
		label: "Loudest day",
		title: loudest.label,
		detail: `${compact(loudest.views)} views across the filter`
	});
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
		...[...posts].sort((a, b) => b.views - a.views).slice(0, 3).map((p, i) => `${i + 1}. ${p.title} — ${creatorById(p.creatorId)?.name ?? ""} · ${PLATFORM_LABEL[p.platform]} · ${full(p.views)} views`)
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
			reach: deltaPct(avgDailyReach, prior.reach / (meta.days || 1))
		},
		er,
		erDelta,
		platforms,
		posts,
		postedViews: posted.views,
		postedPct,
		alwaysPct,
		avgDailyReach,
		read: {
			headline,
			body
		},
		brief: lines.join("\n"),
		signals: signals.slice(0, 3),
		creators,
		since: {
			views: sinceTotals.views,
			engagements: sinceTotals.engagements,
			er: sinceEr,
			cpm,
			cpe,
			progress: campaign.goalViews > 0 ? sinceTotals.views / campaign.goalViews * 100 : 0
		},
		audience,
		response
	};
}
var useDesk = create()(persist((set, get) => ({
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
	setCampaign: (campaignId) => set({
		campaignId,
		postId: null,
		compare: []
	}),
	setRange: (range) => set({ range }),
	setPlatform: (platform) => set({ platform }),
	setChartMode: (chartMode) => set({ chartMode }),
	setSort: (sort) => set({ sort }),
	togglePin: (id) => {
		set({ pins: get().pins.includes(id) ? get().pins.filter((p) => p !== id) : [...get().pins, id] });
	},
	toggleCompare: (id) => {
		const cur = get().compare;
		if (cur.includes(id)) set({ compare: cur.filter((c) => c !== id) });
		else if (cur.length >= 2) set({ compare: [cur[1], id] });
		else set({ compare: [...cur, id] });
	},
	setPost: (postId) => set({ postId })
}), {
	name: "chorus-desk",
	skipHydration: true,
	partialize: (s) => ({
		section: s.section,
		campaignId: s.campaignId,
		range: s.range,
		platform: s.platform,
		chartMode: s.chartMode,
		sort: s.sort,
		pins: s.pins
	})
}));
function useSnapshot() {
	const campaignId = useDesk((s) => s.campaignId);
	const range = useDesk((s) => s.range);
	const platform = useDesk((s) => s.platform);
	return (0, import_react.useMemo)(() => computeSnapshot(campaignId, range, platform), [
		campaignId,
		range,
		platform
	]);
}
var NAV = [
	{
		id: "overview",
		label: "Overview"
	},
	{
		id: "campaigns",
		label: "Campaigns"
	},
	{
		id: "creators",
		label: "Creators"
	},
	{
		id: "content",
		label: "Content"
	},
	{
		id: "audience",
		label: "Audience"
	}
];
function Segmented({ label, value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "radiogroup",
		"aria-label": label,
		className: "scroll-none inline-flex max-w-full gap-1 overflow-x-auto rounded-md bg-subtle p-1",
		children: options.map((option) => {
			const on = option.value === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "radio",
				"aria-checked": on,
				onClick: () => onChange(option.value),
				className: "h-11 shrink-0 rounded-sm px-3 text-sm " + (on ? "bg-fg font-medium text-bg" : "text-muted hover:text-fg"),
				children: option.label
			}, option.value);
		})
	});
}
function Delta({ value }) {
	if (value === null || !Number.isFinite(value)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-faint",
		children: "No prior"
	});
	const up = value >= 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "tabular-nums " + (up ? "text-up" : "text-down"),
		children: [
			up ? "+" : "−",
			Math.abs(value).toFixed(1),
			"%"
		]
	});
}
function PointDelta({ value }) {
	if (value === null || !Number.isFinite(value)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-faint",
		children: "No prior"
	});
	const up = value >= 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "tabular-nums " + (up ? "text-up" : "text-down"),
		children: [
			up ? "+" : "−",
			Math.abs(value).toFixed(1),
			" pt"
		]
	});
}
function CampaignSwitcher() {
	const campaignId = useDesk((s) => s.campaignId);
	const setCampaign = useDesk((s) => s.setCampaign);
	const [open, setOpen] = (0, import_react.useState)(false);
	const ref = (0, import_react.useRef)(null);
	const current = CAMPAIGNS.find((c) => c.id === campaignId) ?? CAMPAIGNS[0];
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		const onPointer = (event) => {
			if (!ref.current?.contains(event.target)) setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		window.addEventListener("mousedown", onPointer);
		return () => {
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("mousedown", onPointer);
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-haspopup": "listbox",
			"aria-expanded": open,
			onClick: () => setOpen((v) => !v),
			className: "flex min-h-11 w-full items-center justify-between gap-3 rounded-md border border-line bg-elevated px-3 py-2 text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block truncate text-sm font-medium",
					children: current.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block truncate text-xs text-muted",
					children: [
						current.client,
						" · ",
						current.status
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
				className: "size-4 shrink-0 text-muted",
				"aria-hidden": true
			})]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "listbox",
			"aria-label": "Campaign",
			className: "absolute left-0 right-0 z-40 mt-1 rounded-lg border border-line bg-elevated p-1",
			children: CAMPAIGNS.map((campaign) => {
				const on = campaign.id === current.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "option",
					"aria-selected": on,
					onClick: () => {
						setCampaign(campaign.id);
						setOpen(false);
					},
					className: "flex min-h-11 w-full items-center justify-between gap-3 rounded-sm px-3 py-2 text-left " + (on ? "bg-subtle" : "hover:bg-subtle"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate text-sm",
							children: campaign.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate text-xs text-muted",
							children: campaign.brief
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 text-xs text-faint",
						children: campaign.status
					})]
				}, campaign.id);
			})
		}) : null]
	});
}
function CopyBrief() {
	const brief = useSnapshot().brief;
	const [state, setState] = (0, import_react.useState)("idle");
	(0, import_react.useEffect)(() => {
		setState("idle");
	}, [brief]);
	async function copy() {
		try {
			await navigator.clipboard.writeText(brief);
			setState("copied");
		} catch {
			setState("failed");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => void copy(),
		className: "inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-ink",
		children: [
			state === "copied" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
				className: "size-4",
				"aria-hidden": true
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
				className: "size-4",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sm:hidden",
				children: state === "copied" ? "Copied" : state === "failed" ? "Failed" : "Copy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden sm:inline",
				children: state === "copied" ? "Brief copied" : state === "failed" ? "Could not copy" : "Copy brief"
			})
		]
	});
}
function Shell({ children }) {
	const section = useDesk((s) => s.section);
	const setSection = useDesk((s) => s.setSection);
	const range = useDesk((s) => s.range);
	const setRange = useDesk((s) => s.setRange);
	const platform = useDesk((s) => s.platform);
	const setPlatform = useDesk((s) => s.setPlatform);
	(0, import_react.useEffect)(() => {
		useDesk.persist.rehydrate();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-bg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-2xl leading-none tracking-tight",
							children: "Chorus"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: "Partnership analytics"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyBrief, {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto max-w-6xl px-4 pt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CampaignSwitcher, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Sections",
						className: "scroll-none mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-3",
						children: NAV.map((item) => {
							const on = section === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-current": on ? "page" : void 0,
								onClick: () => setSection(item.id),
								className: "h-11 shrink-0 rounded-sm px-3 text-sm " + (on ? "bg-fg font-medium text-bg" : "text-muted hover:text-fg"),
								children: item.label
							}, item.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-6xl px-4 pt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
						label: "Range",
						value: range,
						onChange: setRange,
						options: RANGES.map((item) => ({
							value: item.id,
							label: item.label
						}))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
						label: "Platform",
						value: platform,
						onChange: setPlatform,
						options: [{
							value: "all",
							label: "All"
						}, ...PLATFORMS.map((id) => ({
							value: id,
							label: PLATFORM_LABEL[id]
						}))]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "mx-auto max-w-6xl px-4 py-6",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mx-auto max-w-6xl px-4 pb-10 text-xs text-faint",
				children: "Sample desk as of Dec 24, 2026. Chorus reads a studio book — it is not connected to a live ad account."
			})
		]
	});
}
function Kicker({ children }) {
	const snap = useSnapshot();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-xs text-muted",
		children: [
			snap.campaign.name,
			" · ",
			snap.rangeLabel,
			" · ",
			snap.platformLabel,
			children ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [" · ", children] }) : null
		]
	});
}
var DAYS = [
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
	"Sunday"
];
var DAYS_SHORT = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
];
var BLOCKS = [
	{
		short: "12a",
		long: "12a–4a"
	},
	{
		short: "4a",
		long: "4a–8a"
	},
	{
		short: "8a",
		long: "8a–12p"
	},
	{
		short: "12p",
		long: "12p–4p"
	},
	{
		short: "4p",
		long: "4p–8p"
	},
	{
		short: "8p",
		long: "8p–12a"
	}
];
function heatWord(value) {
	if (value > .85) return "the busiest pocket";
	if (value > .65) return "loud";
	if (value > .4) return "steady";
	return "quiet";
}
var GENDER_CLASS = [
	"bg-series",
	"bg-series2",
	"bg-accent"
];
function Audience() {
	const snap = useSnapshot();
	const campaignId = useDesk((s) => s.campaignId);
	const platform = useDesk((s) => s.platform);
	const [sel, setSel] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setSel(null);
	}, [campaignId, platform]);
	const hottest = (0, import_react.useMemo)(() => {
		let best = {
			d: 0,
			b: 0,
			v: -1
		};
		snap.audience.heat.forEach((row, d) => {
			row.forEach((v, b) => {
				if (v > best.v) best = {
					d,
					b,
					v
				};
			});
		});
		return best;
	}, [snap.audience.heat]);
	const active = sel ?? {
		d: hottest.d,
		b: hottest.b
	};
	const activeValue = snap.audience.heat[active.d]?.[active.b] ?? 0;
	const followsPerK = snap.totals.views > 0 ? snap.totals.follows / snap.totals.views * 1e3 : 0;
	const commentsPerK = snap.totals.views > 0 ? snap.totals.comments / snap.totals.views * 1e3 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "trailing audience shape" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display mt-2",
					children: "Audience"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-3xl text-sm text-pretty",
					children: snap.response
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-xs text-muted",
					children: "Age, gender, and the hour grid follow the platform filter and the trailing 90 days. They do not shrink when you switch to 7 days. Cities and interests belong to the campaign."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-2 gap-3 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Save rate",
						value: `${rate(snap.totals.saves, snap.totals.views).toFixed(1)}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Share rate",
						value: `${rate(snap.totals.shares, snap.totals.views).toFixed(1)}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Comments / 1K views",
						value: commentsPerK.toFixed(1)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Follows / 1K views",
						value: followsPerK.toFixed(1)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border border-line bg-elevated p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "When they are here"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted",
						children: [
							DAYS[active.d],
							" · ",
							BLOCKS[active.b]?.long,
							" · ",
							heatWord(activeValue)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "heat-grid mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), BLOCKS.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-center text-xs text-faint",
								children: block.short
							}, block.short))]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "heat-grid",
							children: snap.audience.heat.map((row, d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "contents",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "self-center text-xs text-faint",
									children: DAYS_SHORT[d]
								}), row.map((value, b) => {
									const on = active.d === d && active.b === b;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `${DAYS[d]} ${BLOCKS[b]?.long}, ${heatWord(value)}`,
										"aria-pressed": on,
										onClick: () => setSel({
											d,
											b
										}),
										className: "h-11 rounded-sm bg-accent " + (on ? "ring-2 ring-fg" : ""),
										style: { opacity: .16 + value * .84 }
									}, `${d}-${b}`);
								})]
							}, DAYS[d]))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-faint",
						children: "Quieter cells are overnight. The brightest cell is the habit, not a single post."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-xl border border-line bg-elevated p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium",
							children: "Age"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 flex flex-col gap-3",
							children: snap.audience.ages.map((band) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: band.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums",
									children: [band.pct.toFixed(0), "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 h-2 rounded-full bg-bg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 rounded-full bg-series",
									style: { width: `${band.pct}%` }
								})
							})] }, band.label))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-xl border border-line bg-elevated p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-medium",
								children: "Gender"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex h-3 overflow-hidden rounded-full bg-bg",
								children: snap.audience.genders.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: GENDER_CLASS[index] ?? "bg-series",
									style: { width: `${item.pct}%` }
								}, item.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 flex flex-col gap-2 text-sm",
								children: snap.audience.genders.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2 text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block size-2 rounded-full " + (GENDER_CLASS[index] ?? "bg-series"),
											"aria-hidden": true
										}), item.label]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums",
										children: [item.pct.toFixed(0), "%"]
									})]
								}, item.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-xs text-faint",
								children: "Reported the way platforms hand it over. Unspecified stays in the mix."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-xl border border-line bg-elevated p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-medium",
								children: "Cities"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted",
								children: "Top of the mix, not the whole map."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 flex flex-col gap-3",
								children: snap.audience.geos.map((geo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-28 shrink-0 text-sm",
											children: geo.city
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-2 flex-1 rounded-full bg-bg",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block h-2 rounded-full bg-series2",
												style: { width: `${geo.pct}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "w-10 text-right text-xs tabular-nums text-muted",
											children: [geo.pct.toFixed(0), "%"]
										})
									]
								}, geo.city))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-xl border border-line bg-elevated p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-medium",
								children: "Interests sitting next to the work"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 flex flex-col gap-3",
								children: snap.audience.interests.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs tabular-nums text-muted",
										children: [item.pct.toFixed(0), "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 h-2 rounded-full bg-bg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-2 rounded-full bg-accent",
										style: { width: `${item.pct}%` }
									})
								})] }, item.name))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 text-xs text-faint",
								children: ["Window followers gained: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-muted",
									children: compact(snap.totals.follows)
								})]
							})
						]
					})
				]
			})
		]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-xl border border-line bg-elevated p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 text-2xl font-medium tabular-nums tracking-tight",
			children: value
		})]
	});
}
function Campaigns() {
	const range = useDesk((s) => s.range);
	const platform = useDesk((s) => s.platform);
	const active = useDesk((s) => s.campaignId);
	const setCampaign = useDesk((s) => s.setCampaign);
	const setSection = useDesk((s) => s.setSection);
	const cards = (0, import_react.useMemo)(() => CAMPAIGNS.map((campaign) => computeSnapshot(campaign.id, range, platform)), [range, platform]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "display",
			children: "Campaigns"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-3xl text-sm text-pretty text-muted",
			children: "Window numbers follow the filters. Spend, CPM, and the view goal stay at campaign level, across every platform since the start date."
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-col gap-3",
			children: cards.map((snap) => {
				const on = snap.campaign.id === active;
				const progress = Math.min(100, snap.since.progress);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-xl border border-line bg-elevated p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-lg font-medium",
												children: snap.campaign.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted",
												children: snap.campaign.status
											}),
											on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-accent",
												children: "On the desk"
											}) : null
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: snap.campaign.brief
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-faint",
										children: [
											snap.campaign.client,
											" · ",
											longDate(snap.campaign.start),
											" – ",
											longDate(snap.campaign.end)
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setCampaign(snap.campaign.id);
									setSection("overview");
								},
								className: "h-11 rounded-sm border border-line px-3 text-sm hover:bg-subtle",
								children: on ? "Reading" : "Read this"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-faint",
									children: "Views in window"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-base font-medium tabular-nums",
									children: compact(snap.totals.views)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-faint",
									children: "Engagement"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "mt-1 text-base font-medium tabular-nums",
									children: [snap.er.toFixed(1), "%"]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-faint",
									children: "Shares"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-base font-medium tabular-nums",
									children: compact(snap.totals.shares)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-faint",
									children: "Followers"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-base font-medium tabular-nums",
									children: compact(snap.totals.follows)
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3 text-xs text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["View goal, all platforms since ", longDate(snap.campaign.start)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums text-fg",
									children: [
										compact(snap.since.views),
										" / ",
										compact(snap.campaign.goalViews)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 h-2 rounded-full bg-bg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 rounded-full bg-accent",
									style: { width: `${progress}%` }
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 text-xs sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-faint",
									children: "Spent"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "mt-1 tabular-nums text-fg",
									children: [
										money(snap.campaign.spent),
										" / ",
										money(snap.campaign.budget)
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-faint",
									children: "CPM"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 tabular-nums text-fg",
									children: snap.since.cpm === null ? "—" : money(snap.since.cpm)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-faint",
									children: "Cost / engagement"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 tabular-nums text-fg",
									children: snap.since.cpe === null ? "—" : money(snap.since.cpe)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-faint",
									children: "Rate since start"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "mt-1 tabular-nums text-fg",
									children: [
										snap.since.er.toFixed(1),
										"% · line ",
										snap.campaign.benchmarkEr.toFixed(1),
										"%"
									]
								})] })
							]
						})
					]
				}, snap.campaign.id);
			})
		})]
	});
}
function erOf$1(post) {
	return rate(post.likes + post.comments + post.shares + post.saves, post.views);
}
function Content() {
	const snap = useSnapshot();
	const sort = useDesk((s) => s.sort);
	const setSort = useDesk((s) => s.setSort);
	const setPost = useDesk((s) => s.setPost);
	const [query, setQuery] = (0, import_react.useState)("");
	const rows = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return snap.posts.filter((post) => {
			if (!q) return true;
			const creator = creatorById(post.creatorId);
			return post.title.toLowerCase().includes(q) || post.format.toLowerCase().includes(q) || (creator?.name.toLowerCase().includes(q) ?? false) || (creator?.handle.toLowerCase().includes(q) ?? false);
		}).sort((a, b) => {
			if (sort === "shares") return b.shares - a.shares;
			if (sort === "saves") return b.saves - a.saves;
			if (sort === "rate") return erOf$1(b) - erOf$1(a);
			return b.views - a.views;
		});
	}, [
		snap.posts,
		query,
		sort
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display mt-2",
					children: "Content"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-3xl text-sm text-pretty text-muted",
					children: "Every piece that went up in this window. Open one to see how it sits against that creator's other work."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (event) => setQuery(event.target.value),
					placeholder: "Filter by piece or creator",
					"aria-label": "Filter pieces",
					className: "h-11 w-full rounded-md border border-line bg-elevated px-3 text-sm placeholder:text-faint sm:max-w-sm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
					label: "Sort",
					value: sort,
					onChange: setSort,
					options: [
						{
							value: "views",
							label: "Views"
						},
						{
							value: "rate",
							label: "Rate"
						},
						{
							value: "shares",
							label: "Shares"
						},
						{
							value: "saves",
							label: "Saves"
						}
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted",
				children: [rows.length, " pieces"]
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-line bg-elevated p-4 text-sm text-muted",
				children: "Nothing in this window matches. Widen the range or clear the filter."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-xs text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								scope: "col",
								children: "Piece"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								scope: "col",
								children: "Creator"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 text-right font-medium",
								scope: "col",
								children: "Views"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 text-right font-medium",
								scope: "col",
								children: "Rate"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 text-right font-medium",
								scope: "col",
								children: "Shares"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 text-right font-medium",
								scope: "col",
								children: "Saves"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((post) => {
						const creator = creatorById(post.creatorId);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							tabIndex: 0,
							onClick: () => setPost(post.id),
							onKeyDown: (event) => {
								if (event.key === "Enter" || event.key === " ") {
									event.preventDefault();
									setPost(post.id);
								}
							},
							className: "cursor-pointer border-t border-line hover:bg-subtle",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-3 pr-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium",
										children: post.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted",
										children: [
											PLATFORM_LABEL[post.platform],
											" · ",
											post.format,
											" · ",
											longDate(post.date)
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-3 text-muted",
									children: creator?.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-3 text-right tabular-nums",
									children: compact(post.views)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-3 pr-3 text-right tabular-nums",
									children: [erOf$1(post).toFixed(1), "%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-3 text-right tabular-nums",
									children: compact(post.shares)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 text-right tabular-nums",
									children: compact(post.saves)
								})
							]
						}, post.id);
					}) })]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-3 md:hidden",
				children: rows.map((post) => {
					const creator = creatorById(post.creatorId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPost(post.id),
						className: "rounded-xl border border-line bg-elevated p-4 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-medium",
									children: post.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 tabular-nums",
									children: compact(post.views)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted",
								children: [
									creator?.name,
									" · ",
									PLATFORM_LABEL[post.platform],
									" · ",
									post.format
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs tabular-nums text-muted",
								children: [
									erOf$1(post).toFixed(1),
									"% rate · ",
									full(post.shares),
									" shares · ",
									full(post.saves),
									" saves"
								]
							})
						]
					}, post.id);
				})
			})] })
		]
	});
}
function initials(name) {
	return name.split(" ").slice(0, 2).map((part) => part[0] ?? "").join("");
}
function Creators() {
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
	const pair = compare.map((id) => rows.find((row) => row.creator.id === id)).filter((row) => Boolean(row));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display mt-2",
					children: "Creators"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-3xl text-sm text-pretty text-muted",
					children: "Numbers here are posted work only, inside the window. Fit is a read on the brief, not a follower count. Pin someone to keep them at the top. Compare any two."
				})
			] }),
			pair.length === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compare, {
				a: pair[0],
				b: pair[1]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: pair.length === 1 ? "Pick one more creator to put them side by side." : "Select two creators to compare."
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-line bg-elevated p-4 text-sm text-muted",
				children: "No creators on this platform for the campaign."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: rows.map((row) => {
					const pinned = pins.includes(row.creator.id);
					const comparing = compare.includes(row.creator.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl border border-line bg-elevated p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex min-w-0 items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid size-11 shrink-0 place-items-center rounded-md bg-subtle text-sm font-medium",
										"aria-hidden": true,
										children: initials(row.creator.name)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "truncate text-base font-medium",
											children: row.creator.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "truncate text-xs text-muted",
											children: [
												row.creator.handle,
												" · ",
												row.creator.base
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-faint",
										children: "Fit"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-medium tabular-nums",
										children: row.fit.score
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted",
								children: row.fit.why
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-faint",
								children: row.creator.lane
							}),
							row.posts === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-muted",
								children: "No piece in this window."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-4 grid grid-cols-3 gap-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-faint",
										children: "Views"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 tabular-nums text-fg",
										children: compact(row.totals.views)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-faint",
										children: "Engagement"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
										className: "mt-1 tabular-nums text-fg",
										children: [row.er.toFixed(1), "%"]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-faint",
										children: "Saves"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 tabular-nums text-fg",
										children: compact(row.totals.saves)
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": comparing,
									onClick: () => toggleCompare(row.creator.id),
									className: "h-11 flex-1 rounded-sm border text-sm " + (comparing ? "border-fg bg-fg font-medium text-bg" : "border-line hover:bg-subtle"),
									children: comparing ? "Comparing" : "Compare"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": pinned,
									onClick: () => togglePin(row.creator.id),
									className: "h-11 flex-1 rounded-sm border text-sm " + (pinned ? "border-accent text-accent" : "border-line hover:bg-subtle"),
									children: pinned ? "Pinned" : "Pin"
								})]
							})
						]
					}, row.creator.id);
				})
			})
		]
	});
}
function Compare({ a, b }) {
	const metrics = [
		{
			label: "Views",
			left: a.totals.views,
			right: b.totals.views,
			fmt: compact
		},
		{
			label: "Engagement",
			left: a.er,
			right: b.er,
			fmt: (n) => `${n.toFixed(1)}%`
		},
		{
			label: "Shares",
			left: a.totals.shares,
			right: b.totals.shares,
			fmt: compact
		},
		{
			label: "Saves",
			left: a.totals.saves,
			right: b.totals.saves,
			fmt: compact
		},
		{
			label: "Followers",
			left: a.totals.follows,
			right: b.totals.follows,
			fmt: compact
		},
		{
			label: "Fit",
			left: a.fit.score,
			right: b.fit.score,
			fmt: (n) => String(Math.round(n))
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl border border-line bg-elevated p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: "Side by side"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm font-medium",
					children: a.creator.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs text-muted",
					children: a.creator.handle
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm font-medium",
						children: b.creator.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted",
						children: b.creator.handle
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-col gap-3",
				children: metrics.map((metric) => {
					const max = Math.max(metric.left, metric.right, 1);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[1fr_auto_1fr] items-baseline gap-2 text-xs tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-right text-fg",
								children: metric.fmt(metric.left)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-faint",
								children: metric.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-fg",
								children: metric.fmt(metric.right)
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-2 items-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 w-full rounded-full bg-bg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ml-auto h-2 rounded-full bg-series",
									style: { width: `${metric.left / max * 100}%` }
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 rounded-full bg-bg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 rounded-full bg-accent",
								style: { width: `${metric.right / max * 100}%` }
							})
						})]
					})] }, metric.label);
				})
			})
		]
	});
}
function useReducedMotion() {
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const apply = () => setReduced(mq.matches);
		apply();
		mq.addEventListener("change", apply);
		return () => mq.removeEventListener("change", apply);
	}, []);
	return reduced;
}
function Tip({ active, payload, label }) {
	const row = payload?.[0]?.payload;
	if (!active || !row) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-56 rounded-md border border-line bg-elevated px-3 py-2 text-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 tabular-nums text-fg",
				children: ["Views ", compact(row.views)]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tabular-nums text-fg",
				children: ["Engagements ", compact(row.engagements)]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tabular-nums text-muted",
				children: ["Shares ", compact(row.shares)]
			}),
			row.postLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 text-muted",
				children: row.postLabel
			}) : null
		]
	});
}
function logDomain(values) {
	const nums = values.filter((value) => value > 0);
	if (!nums.length) return [1, 10];
	const min = Math.min(...nums);
	const max = Math.max(...nums);
	if (min === max) return [min / 2, max * 2];
	return [min / 1.25, max * 1.15];
}
function TrendChart({ data, mode }) {
	const animate = !useReducedMotion();
	const tick = {
		fill: "var(--color-faint)",
		fontSize: 12
	};
	const interval = data.length > 40 ? 13 : data.length > 14 ? 3 : 0;
	const yKey = mode === "volume" ? "views" : "viewsIdx";
	const domain = mode === "volume" ? logDomain(data.map((row) => row.views)) : logDomain(data.flatMap((row) => [row.viewsIdx, row.engIdx]));
	const marks = data.filter((row) => row.postCount > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-64 w-full min-w-0 lg:h-80",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data,
				margin: {
					top: 12,
					right: 8,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						vertical: false,
						stroke: "var(--color-line)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "label",
						tick,
						axisLine: false,
						tickLine: false,
						interval,
						minTickGap: 16
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						scale: "log",
						domain,
						tick,
						axisLine: false,
						tickLine: false,
						width: mode === "volume" ? 48 : 36,
						tickFormatter: (value) => mode === "volume" ? compact(value) : String(Math.round(value))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tip, {}),
						cursor: { stroke: "var(--color-line)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: yKey,
						stroke: "var(--color-series)",
						strokeWidth: 2,
						dot: false,
						activeDot: false,
						isAnimationActive: animate
					}),
					mode === "shape" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "engIdx",
						stroke: "var(--color-accent)",
						strokeWidth: 2,
						dot: false,
						activeDot: false,
						isAnimationActive: animate
					}) : null,
					marks.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceDot, {
						x: row.label,
						y: row[yKey],
						r: 3.5,
						fill: "var(--color-accent)",
						stroke: "var(--color-elevated)",
						strokeWidth: 1,
						ifOverflow: "visible"
					}, row.date))
				]
			})
		})
	});
}
function Metric({ icon, label, value, note }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-xl border border-line bg-elevated p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-xs text-muted",
				children: [icon, label]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 text-2xl font-medium tracking-tight tabular-nums",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 text-xs",
				children: note
			})
		]
	});
}
function Overview() {
	const snap = useSnapshot();
	const mode = useDesk((s) => s.chartMode);
	const setMode = useDesk((s) => s.setChartMode);
	const platform = useDesk((s) => s.platform);
	const setPlatform = useDesk((s) => s.setPlatform);
	const setPost = useDesk((s) => s.setPost);
	const setSection = useDesk((s) => s.setSection);
	const parts = [
		{
			label: "Likes",
			value: snap.totals.likes,
			className: "bg-series2"
		},
		{
			label: "Comments",
			value: snap.totals.comments,
			className: "bg-faint"
		},
		{
			label: "Shares",
			value: snap.totals.shares,
			className: "bg-accent"
		},
		{
			label: "Saves",
			value: snap.totals.saves,
			className: "bg-series"
		}
	];
	const partSum = parts.reduce((a, p) => a + p.value, 0) || 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "as of Dec 24" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display mt-2",
						children: snap.read.headline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-3xl text-sm text-pretty",
						children: snap.read.body
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-2 gap-3 xl:grid-cols-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
							className: "size-3.5",
							"aria-hidden": true
						}),
						label: "Views",
						value: compact(snap.totals.views),
						note: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delta, { value: snap.deltas.views })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
							className: "size-3.5",
							"aria-hidden": true
						}),
						label: "Shares",
						value: compact(snap.totals.shares),
						note: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delta, { value: snap.deltas.shares })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, {
							className: "size-3.5",
							"aria-hidden": true
						}),
						label: "Engagement",
						value: `${snap.er.toFixed(1)}%`,
						note: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex flex-wrap items-center gap-x-2 gap-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PointDelta, { value: snap.erDelta }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-faint",
								children: [
									"Line ",
									snap.campaign.benchmarkEr.toFixed(1),
									"%"
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
							className: "size-3.5",
							"aria-hidden": true
						}),
						label: "Saves",
						value: compact(snap.totals.saves),
						note: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delta, { value: snap.deltas.saves })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
							className: "size-3.5",
							"aria-hidden": true
						}),
						label: "Followers",
						value: compact(snap.totals.follows),
						note: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delta, { value: snap.deltas.follows })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
							className: "size-3.5",
							"aria-hidden": true
						}),
						label: "Daily reach",
						value: compact(snap.avgDailyReach),
						note: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delta, { value: snap.deltas.reach })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-line bg-elevated p-4 lg:col-span-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-medium",
								children: mode === "shape" ? "Shape of the window" : "Volume"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted",
								children: mode === "shape" ? "Log scale. 100 is an average day. Dots mark a piece going up." : "Log scale, so one viral day does not flatten the rest. Dots mark a piece."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
								label: "Chart mode",
								value: mode,
								onChange: setMode,
								options: [{
									value: "shape",
									label: "Shape"
								}, {
									value: "volume",
									label: "Volume"
								}]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-4 text-xs text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block size-2 rounded-full bg-series",
									"aria-hidden": true
								}), "Views"]
							}), mode === "shape" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block size-2 rounded-full bg-accent",
									"aria-hidden": true
								}), "Engagements"]
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {
								data: snap.series,
								mode
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-line bg-elevated p-4 lg:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium",
							children: "Where views came from"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: "Tap a platform to filter the desk. Tap again for all."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: snap.platforms.map((item) => {
								const on = platform === item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": on,
									onClick: () => setPlatform(on ? "all" : item.id),
									className: "flex min-h-11 w-full items-center gap-3 text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-24 shrink-0 text-sm " + (on ? "text-fg" : "text-muted"),
											children: item.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-2 flex-1 rounded-full bg-bg",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block h-2 rounded-full " + (on ? "bg-accent" : "bg-series2"),
												style: { width: `${Math.max(2, item.share)}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "w-10 shrink-0 text-right text-xs tabular-nums text-muted",
											children: [item.share.toFixed(0), "%"]
										})
									]
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 border-t border-line pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-medium",
									children: "What the engagement was"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 flex h-3 overflow-hidden rounded-full bg-bg",
									children: parts.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: part.className,
										style: { width: `${part.value / partSum * 100}%` },
										title: part.label
									}, part.label))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 grid grid-cols-2 gap-2 text-xs text-muted",
									children: parts.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "inline-block size-2 rounded-full " + part.className,
												"aria-hidden": true
											}), part.label]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums text-fg",
											children: compact(part.value)
										})]
									}, part.label))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 border-t border-line pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-medium",
									children: "Posted against always-on"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex h-3 overflow-hidden rounded-full bg-bg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-series",
										style: { width: `${snap.postedPct}%` }
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-series3",
										style: { width: `${snap.alwaysPct}%` }
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-xs text-muted",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums text-fg",
											children: [snap.postedPct.toFixed(0), "%"]
										}),
										" posted work ·",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums text-fg",
											children: [snap.alwaysPct.toFixed(0), "%"]
										}),
										" always-on community"
									]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium",
					children: "What moved"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSection("content"),
					className: "h-11 text-sm text-muted hover:text-fg",
					children: "All pieces"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-3",
				children: snap.signals.map((signal) => {
					const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: signal.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 text-base font-medium",
							children: signal.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted",
							children: signal.detail
						})
					] });
					return signal.postId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPost(signal.postId ?? null),
						className: "rounded-xl border border-line bg-elevated p-4 text-left hover:bg-subtle",
						children: inner
					}, signal.label) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
						className: "rounded-xl border border-line bg-elevated p-4",
						children: inner
					}, signal.label);
				})
			})] })
		]
	});
}
function erOf(post) {
	return rate(post.likes + post.comments + post.shares + post.saves, post.views);
}
function PostDrawer() {
	const postId = useDesk((s) => s.postId);
	const setPost = useDesk((s) => s.setPost);
	const snap = useSnapshot();
	const closeRef = (0, import_react.useRef)(null);
	const post = snap.posts.find((item) => item.id === postId);
	(0, import_react.useEffect)(() => {
		if (!post) return;
		closeRef.current?.focus();
		const onKey = (event) => {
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
	const share = postedViews > 0 ? post.views / postedViews * 100 : 0;
	const stats = [
		["Views", full(post.views)],
		["Reach", full(post.reach)],
		["Shares", full(post.shares)],
		["Saves", full(post.saves)],
		["Likes", full(post.likes)],
		["Comments", full(post.comments)],
		["Followers", full(post.follows)],
		["Rate", `${thisEr.toFixed(1)}%`]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex justify-end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close piece",
			className: "absolute inset-0 bg-bg/80",
			onClick: () => setPost(null)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "piece-title",
			className: "relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-line bg-elevated p-4 sm:rounded-l-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [
							PLATFORM_LABEL[post.platform],
							" · ",
							post.format,
							" · ",
							longDate(post.date)
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						ref: closeRef,
						type: "button",
						onClick: () => setPost(null),
						className: "grid size-11 shrink-0 place-items-center rounded-sm border border-line",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-4",
							"aria-hidden": true
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "piece-title",
					className: "display mt-3 text-balance",
					children: post.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						creator?.name,
						" · ",
						creator?.handle
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 border-l border-line pl-3 text-sm",
					children: post.caption
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-5 grid grid-cols-2 gap-3",
					children: stats.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-bg px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-faint",
							children: label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-base font-medium tabular-nums",
							children: value
						})]
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: peers.length < 2 ? "This is their only piece in the window." : Math.abs(gap) < .15 ? `In line with their other pieces here, which sit at ${peerEr.toFixed(1)}%.` : `${gap > 0 ? "Above" : "Below"} their other pieces here by ${Math.abs(gap).toFixed(1)} points. Their window rate is ${peerEr.toFixed(1)}%.`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						share.toFixed(0),
						"% of posted views in this filter. Shared ",
						rate(post.shares, post.views).toFixed(1),
						"% · saved",
						" ",
						rate(post.saves, post.views).toFixed(1),
						"%."
					]
				})
			]
		})]
	});
}
function Home() {
	const section = useDesk((s) => s.section);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		section === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, {}) : null,
		section === "campaigns" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campaigns, {}) : null,
		section === "creators" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Creators, {}) : null,
		section === "content" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, {}) : null,
		section === "audience" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Audience, {}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostDrawer, {})
	] });
}
export { Home as component };
