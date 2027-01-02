export type ProjectDetail = {
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  featured: boolean;
  year: string;
  role: string;
  stack: string;
  timeline: string;
  /** First and last month worked on, as "YYYY-MM-DD". */
  start: string;
  end: string;
  status: string;
  statusUrl?: string;
  heroImage?: string;
  heroCaption?: string;
  problem: string;
  whatBuilt: string;
  whatBuiltBullets: string[];
  whatChanged: string;
  screenshots: { caption: string; width: number; height: number; url?: string }[];
  builtWith: { name: string; icon: string }[];
  demoUrl?: string;
  githubUrl?: string;
  prev?: { title: string; slug: string };
  next?: { title: string; slug: string };
};

const projects: ProjectDetail[] = [
  {
    slug: "hostr",
    title: "Hostr",
    tagline: "AI-assisted event management for organizers and attendees",
    icon: "/projects/hostr.png",
    featured: true,
    year: "2025",
    role: "Solo — design + full-stack build",
    stack: "Next.js · Convex · Clerk",
    timeline: "Dec 2025 – Aug 2026, nights/weekends",
    start: "2025-12-01",
    end: "2026-08-01",
    status: "Live",
    statusUrl: "https://hostr-ai.vercel.app/",
    heroImage: "/projects/hostr/hero.jpg",
    heroCaption: "Hostr landing page",
    problem:
      "Event management workflows are often fragmented across tools — a form for signups, a spreadsheet for attendees, no visibility into who's actually registered. Organizers spend more time stitching tools together than running the event, and attendees get a clunky, inconsistent discovery and registration experience.",
    whatBuilt:
      "A full-stack event platform covering the whole lifecycle: AI-assisted event creation, organizer dashboards, SEO-friendly public event pages, and QR-based ticketing with an organizer check-in flow. Auth and protected routes run through Clerk, with Convex handling structured data and real-time updates.",
    whatBuiltBullets: [
      "AI event generation via Gemini — a prompt becomes a structured title, description, category and capacity suggestion, gated by sign-in and a per-user rate limit",
      "Unique QR ticket per registration, scanned at the door through an in-browser html5-qrcode check-in modal that flips registrations to checked-in in Convex",
      "Clerk Billing webhook (via Svix) syncing free/pro plan state into Convex to gate the free-event limit, independent of client-reported onboarding state",
    ],
    whatChanged:
      "The AI generation endpoint rate-limits per user with an in-memory Map, which only holds within a single serverless instance on Vercel — I'd move that to a shared store like Upstash Redis so the limit actually holds across instances.",
    screenshots: [
      { caption: "Hostr on mobile", width: 390, height: 844, url: "/projects/hostr/mobile.jpg" },
      { caption: "How it works, for attendees and organizers", width: 1200, height: 800, url: "/projects/hostr/how-it-works.jpg" },
    ],
    builtWith: [
      { name: "Next.js", icon: "/tech-stack/nextjs.png" },
      { name: "React", icon: "/tech-stack/react.png" },
      { name: "Convex", icon: "/tech-stack/convex.png" },
      { name: "Clerk", icon: "/tech-stack/clerk.jpeg" },
      { name: "Gemini", icon: "/tech-stack/gemini.png" },
      { name: "Tailwind CSS", icon: "/tech-stack/tailwindcss.png" },
    ],
    demoUrl: "https://hostr-ai.vercel.app/",
    githubUrl: "https://github.com/praveen-raj-r/hostr",
    next: { title: "Weatherly", slug: "weatherly" },
  },
  {
    slug: "weatherly",
    title: "Weatherly",
    tagline: "Minimal weather app — current conditions, hourly trend, and a 5-day forecast for any city",
    icon: "/projects/weatherly.png",
    featured: true,
    year: "2025",
    role: "Solo — design + frontend build",
    stack: "React · TypeScript · TanStack Query · OpenWeather API",
    timeline: "Built Mar 2025, revisited Dec 2025 – Jan 2026 for polish",
    start: "2025-03-01",
    end: "2026-01-01",
    status: "Shipped",
    heroImage: "/projects/weatherly/hero.jpg",
    heroCaption: "Current conditions, 24-hour trend and 5-day forecast",
    problem:
      "Most weather apps overload one screen with hourly bars, pressure, UV index and more, all competing for attention when someone usually just wants today's conditions and a quick check on a few other cities. Weatherly scopes that down to current conditions, an hourly trend, and a 5-day outlook, with favorites for the cities you actually check.",
    whatBuilt:
      "A two-route React app — a home dashboard for the geolocated city and a per-city search route — built on OpenWeatherMap's current weather, forecast, and geocoding endpoints. It shows current conditions, an hourly temperature chart, a 5-day forecast, and lets you save favorite cities and revisit recent searches through a cmdk command palette.",
    whatBuiltBullets: [
      "TanStack Query layer over the OpenWeatherMap current/forecast/reverse-geocode endpoints, with a 5-minute staleTime and 10-minute gcTime so repeat lookups (e.g. reopening a favorite) skip the network",
      "cmdk-based city search gated to 3+ characters, merging live geocoding results with saved favorites and a localStorage-backed history of the last 10 searches",
      "Favorites and search history persisted via a shared useLocalStorage hook wrapped in TanStack Query mutations, rendered as a horizontally-scrollable strip that fetches live weather per saved city",
    ],
    whatChanged:
      "The city search has no debounce — every keystroke past 3 characters fires a new geocoding request, and only TanStack Query's cache keeps that from hitting the API repeatedly. I'd add a debounce, and also wire the current-conditions card's background to actual weather data instead of the fixed slate gradient it uses now.",
    screenshots: [
      { caption: "Current conditions on mobile", width: 390, height: 844, url: "/projects/weatherly/mobile.jpg" },
      { caption: "5-day forecast", width: 1200, height: 800, url: "/projects/weatherly/forecast.jpg" },
    ],
    builtWith: [
      { name: "React", icon: "/tech-stack/react.png" },
      { name: "TypeScript", icon: "/tech-stack/typescript.png" },
      { name: "Vite", icon: "/tech-stack/vite.jpg" },
      { name: "TanStack Query", icon: "/tech-stack/tanstack.png" },
      { name: "Tailwind CSS", icon: "/tech-stack/tailwindcss.png" },
      { name: "React Router", icon: "/tech-stack/react-router.jpeg" },
    ],
    githubUrl: "https://github.com/praveen-raj-r/weatherly",
    prev: { title: "Hostr", slug: "hostr" },
    next: { title: "Inkbot", slug: "inkbot" },
  },
  {
    slug: "inkbot",
    title: "Inkbot",
    tagline: "AI-assisted creator CMS for writing, publishing and audience engagement",
    icon: "/projects/inkbot.png",
    featured: true,
    year: "2025",
    role: "Solo — design + full-stack build",
    stack: "Next.js · Convex · Clerk · Gemini",
    timeline: "Dec 2025 – Aug 2026, nights/weekends",
    start: "2025-12-01",
    end: "2026-08-01",
    status: "Live",
    statusUrl: "https://inkbotai.vercel.app/",
    problem:
      "Content creators juggle separate tools for drafting, editing, media hosting, and tracking engagement, which fragments the workflow and buries a simple question: which posts are actually landing with readers. Inkbot puts writing, publishing, and audience analytics behind one authenticated dashboard so a creator isn't stitching together a CMS, an image host, and a spreadsheet just to run a blog.",
    whatBuilt:
      "A full-stack creator CMS on Next.js and Convex: a rich-text post editor with AI-assisted drafting via Gemini, Clerk-gated ImageKit image uploads, and a public feed with profiles, follows, likes and comments. A dashboard surfaces per-post analytics — views, likes, comments, and a 30-day daily-views chart — computed from Convex queries.",
    whatBuiltBullets: [
      "Gemini-backed content actions (app/actions/gemini.js): generateBlogContent() drafts an 800-1200 word HTML post from a title/category/tags, and improveContent() rewrites existing content in 'expand', 'simplify' or 'enhance' modes",
      "Clerk-authenticated ImageKit upload route that rejects unauthenticated requests before touching storage and namespaces every file under the uploader's user ID with a sanitized filename",
      "Optimistic Convex mutations (useConvexMutation().withOptimisticUpdate) for follows and likes across the feed, profile, post and followers pages, backed by compound indexes (by_post_user, by_relationship) that prevent duplicate likes/follows server-side",
    ],
    whatChanged:
      "The dashboard's comments/followers growth percentages are hardcoded placeholders (commentsGrowth = totalComments > 0 ? 15 : 0) rather than real 30-day deltas — I'd backfill those from historical snapshots the way the daily-views chart already does with the dailyStats table.",
    screenshots: [
      { caption: "Content editor view", width: 1200, height: 800 },
      { caption: "Output card view", width: 390, height: 844 },
    ],
    builtWith: [
      { name: "Next.js", icon: "/tech-stack/nextjs.png" },
      { name: "React", icon: "/tech-stack/react.png" },
      { name: "Convex", icon: "/tech-stack/convex.png" },
      { name: "Clerk", icon: "/tech-stack/clerk.jpeg" },
      { name: "Gemini", icon: "/tech-stack/gemini.png" },
      { name: "Tailwind CSS", icon: "/tech-stack/tailwindcss.png" },
    ],
    demoUrl: "https://inkbotai.vercel.app/",
    githubUrl: "https://github.com/praveen-raj-r/inkbot",
    prev: { title: "Weatherly", slug: "weatherly" },
    next: { title: "Live Board", slug: "live-board" },
  },
  {
    slug: "live-board",
    title: "Live Board",
    tagline: "Real-time collaborative Kanban board — one board, shared via URL, no accounts needed",
    icon: "/projects/live-board.png",
    featured: true,
    year: "2026",
    role: "Solo — design + full-stack build",
    stack: "React · TypeScript · Supabase · dnd-kit",
    timeline: "Aug – Sep 2026, nights/weekends",
    start: "2026-08-01",
    end: "2026-09-01",
    status: "Live",
    statusUrl: "https://live-kanban-board.vercel.app/",
    heroImage: "/projects/live-board/hero.jpg",
    heroCaption: "Kanban board with sample cards",
    problem:
      "Most Kanban tools assume you're setting up a persistent workspace — sign up, create an org, invite people — before you can track a single list of tasks together. For a quick, ad hoc bit of shared planning, that's a lot of friction for something that should be as simple as sharing a link. LiveBoard skips all of it: one URL is the whole access model, and anyone who opens it is instantly looking at, and editing, the same live board.",
    whatBuilt:
      "A single-page Kanban board built directly on dnd-kit primitives rather than a drag-and-drop library, with full keyboard support alongside mouse and touch. Supabase (Postgres + Realtime) handles persistence, optimistic mutations, live sync across every connected client, and presence with live cursors — all over one realtime channel per board.",
    whatBuiltBullets: [
      "Custom dnd-kit keyboard coordinate getter — the default one aims at the nearest droppable's raw corner, which fails to target an empty column's card-list body; replaced it with one that explicitly targets sibling-card and column-body rects so keyboard-only users can move cards across columns",
      "One Supabase Realtime channel per board multiplexing Postgres Changes (columns/cards), Presence keyed by userId, and cursor Broadcast throttled to 40ms client-side, with a fingerprint-based echo tracker so a client's own optimistic write isn't re-applied when its own realtime confirmation arrives later",
      "Fully optimistic TanStack Query mutations (onMutate/onError rollback) against Supabase with row-level security, including diagnosing and fixing a REPLICA IDENTITY bug that silently dropped realtime DELETE events because the filter column wasn't in the WAL's default 'old' record",
    ],
    whatChanged:
      "Conflict resolution is last-write-wins by timestamp, which is fine for whole-card drags but would silently discard one side of two people editing the same field at once. If rebuilding, I'd reach for a proper CRDT — something like Yjs — specifically for the card description field, where concurrent text edits are the realistic failure case.",
    screenshots: [
      { caption: "Kanban board on mobile", width: 390, height: 844, url: "/projects/live-board/mobile.jpg" },
    ],
    builtWith: [
      { name: "React", icon: "/tech-stack/react.png" },
      { name: "TypeScript", icon: "/tech-stack/typescript.png" },
      { name: "Vite", icon: "/tech-stack/vite.jpg" },
      { name: "Supabase", icon: "/tech-stack/supabase.png" },
      { name: "TanStack Query", icon: "/tech-stack/tanstack.png" },
      { name: "Tailwind CSS", icon: "/tech-stack/tailwindcss.png" },
      { name: "React Router", icon: "/tech-stack/react-router.jpeg" },
    ],
    demoUrl: "https://live-kanban-board.vercel.app/",
    githubUrl: "https://github.com/praveen-raj-r/live-board",
    prev: { title: "Inkbot", slug: "inkbot" },
    next: { title: "VitalScope", slug: "vitalscope" },
  },
  {
    slug: "vitalscope",
    title: "VitalScope",
    tagline: "Real-user Core Web Vitals monitoring: a tiny SDK plus a dashboard",
    icon: "/projects/vitalscope/icon.svg",
    heroImage: "/projects/vitalscope/overview.png",
    heroCaption: "VitalScope dashboard overview with sample data",
    featured: true,
    year: "2026",
    role: "Solo — design + full-stack build",
    stack: "Next.js · Supabase · TypeScript SDK",
    timeline: "Nov 2026",
    start: "2026-11-01",
    end: "2026-11-01",
    status: "Live",
    statusUrl: "https://vitalscope-rum.vercel.app/",
    problem:
      "A lab test shows how fast a page is on one machine, not how fast it is for the people actually visiting it. To answer that you need measurements from real visits, broken down by page, device and release, and you need to know when there are too few samples to trust a number.",
    whatBuilt:
      "An SDK published to npm and a dashboard. The SDK measures LCP, INP and CLS in the visitor's browser and sends one beacon when the page is hidden. The dashboard shows the 75th percentile by page, device and release, and compares two releases side by side.",
    whatBuiltBullets: [
      "SDK under 5 KB gzipped including web-vitals, with CI failing if it grows past the budget; it never throws, sets no cookies and stores no IP addresses",
      "One row per page view and metric, so a CLS or INP value that is reported again doesn't count the same visit twice",
      "Daily rollups built with a SQL CUBE, because percentiles can't be combined across rows, and no verdict on any number backed by fewer than 30 samples",
    ],
    whatChanged:
      "The ingest endpoint's rate limiter is in memory, so it only holds per serverless instance. The dashboard also has no dark mode yet, and the SDK's default endpoint is still the Vercel address instead of a custom domain.",
    screenshots: [
      { caption: "Dashboard on mobile", width: 780, height: 1688, url: "/projects/vitalscope/overview-mobile.png" },
      { caption: "Per-page LCP distribution", width: 1280, height: 1500, url: "/projects/vitalscope/page-detail.png" },
    ],
    builtWith: [
      { name: "Next.js", icon: "/tech-stack/nextjs.png" },
      { name: "React", icon: "/tech-stack/react.png" },
      { name: "TypeScript", icon: "/tech-stack/typescript.png" },
      { name: "Supabase", icon: "/tech-stack/supabase.png" },
      { name: "Tailwind CSS", icon: "/tech-stack/tailwindcss.png" },
    ],
    demoUrl: "https://vitalscope-rum.vercel.app/",
    githubUrl: "https://github.com/praveen-raj-r/vitalscope",
    prev: { title: "Live Board", slug: "live-board" },
  },
];

export default projects;
