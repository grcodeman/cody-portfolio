export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  categories: string[];
  images: string[];
  links: ProjectLink[];
  featured: boolean;
  /** still being worked on; shows an "Active" badge */
  active?: boolean;
  award?: string;
};

export const CATEGORIES = [
  "All",
  "AI/ML",
  "Web Dev",
  "Hackathon",
  "Mobile",
  "IT Tools",
  "AR/VR",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const projects: Project[] = [
  // --- Featured: the home page shows these six, in this order ---
  {
    slug: "atom-medic",
    title: "ATOM Medic",
    description:
      "HoloLens 2 mixed reality assistant that walks EMS crews step by step through pediatric medication dosing, with a companion Flutter tablet app and Firebase sync.",
    tech: ["Unity", "HoloLens", "Flutter", "Firebase", "Blender"],
    categories: ["Mobile", "AR/VR"],
    images: ["/projects/atom.png", "/projects/atom2.png", "/projects/atom3.png"],
    links: [{ label: "Presentation", url: "https://drive.google.com/file/d/1XQR8a8fOhKnBW354L3MIUmQ4YsgYtl55/view" }, { label: "Article", url: "https://wmich.edu/news/2023/05/71778" }],
    featured: true,
  },
  {
    slug: "cultivate269",
    title: "Cultivate269® Website",
    description: "Client website build for a local organization using Next.js and Tailwind CSS.",
    tech: ["React", "Tailwind CSS", "Supabase"],
    categories: ["Web Dev"],
    images: ["/projects/cultivate1.png", "/projects/cultivate2.png", "/projects/cultivate3.png", "/projects/cultivate4.png"],
    links: [{ label: "Live Site", url: "https://cultivate269.com/" }, { label: "Article", url: "https://wmich.edu/news/news/2026/04/cultivate-269-2026-pitch-competition-winner-sam-marseille" }],
    featured: true,
    active: true,
  },
  {
    slug: "bronconav",
    title: "BroncoNav",
    description:
      "Campus ride platform for WMU Disability Services, built to WCAG standards with a VPAT and screen reader testing in JAWS and VoiceOver.",
    tech: ["Next.js", "TypeScript", "Accessibility"],
    categories: ["Web Dev"],
    images: ["/projects/bronconav.png", "/projects/bronconav2.png", "/projects/bronconav3.png"],
    links: [{ label: "Live Site", url: "https://www.bronconav.com/" }, { label: "Article", url: "https://www.westernherald.com/news/article_e1c3bf06-8b82-4ac7-ac92-fd11bb3c68c5.html" }],
    featured: true,
    active: true,
  },
  {
    slug: "ignite-atp",
    title: "Ignite Camp AI Platform",
    description:
      "AI platform for camp staff with General, Research, and Prototype modes - access-code auth, per-user energy budgets, and one-shot clickable prototypes.",
    tech: ["Next.js", "Nebius", "Supabase", "Firecrawl"],
    categories: ["AI/ML", "Web Dev"],
    images: ["/projects/ignite.png", "/projects/ignite2.png", "/projects/ignite3.png"],
    links: [{ label: "Live Site", url: "https://igniteatp.com" }],
    featured: true,
  },
  {
    slug: "ogiek-messenger",
    title: "Ogiek Messenger",
    description:
      "SMS system for the Ogiek community with preset menus and an LLM-powered RAG engine for custom queries.",
    tech: ["Python", "Ollama", "Langchain", "SMS"],
    categories: ["AI/ML"],
    images: ["/projects/ogiek.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/sautiyaogiek" }],
    featured: true,
  },
  {
    slug: "vantage",
    title: "Vantage",
    description:
      "AI expert-matching chat with Stripe credit tiers, OTP auth, Cal.com and Calendly booking webhooks, and Resend transactional email.",
    tech: ["Next.js", "Stripe", "Resend", "Cal.com"],
    categories: ["AI/ML", "Web Dev"],
    images: ["/projects/vantage.png", "/projects/vantage2.png"],
    links: [{ label: "Live Site", url: "https://liminalgroupvantage.com/" }],
    featured: true,
    active: true,
  },
  // --- Everything else ---
  {
    slug: "swivelserve",
    title: "SwivelServe",
    description:
      "B2B corporate gifting portal integrating the Shopify Admin API for orders and ShipStation for fulfillment.",
    tech: ["Next.js", "Supabase", "Shopify Admin API", "ShipStation"],
    categories: ["Web Dev"],
    images: ["/projects/swivelserve.png", "/projects/swivelserve2.png", "/projects/swivelserve3.png"],
    links: [{ label: "Live Site", url: "https://portal.swivelserve.com/" }],
    featured: false,
  },
  {
    slug: "volleynet",
    title: "VolleyNet",
    description:
      "Volleyball community app with over-the-air releases, SMS notifications, and product analytics wired end to end.",
    tech: ["Flutter", "Supabase", "Twilio", "Shorebird OTA", "PostHog", "Metabase"],
    categories: ["Mobile"],
    images: ["/projects/volleynet.png", "/projects/volleynet2.png"],
    links: [{ label: "Live Site", url: "https://www.volleynetapp.com/" }, { label: "App Store", url: "https://apps.apple.com/us/app/volleynet-sports-social-app/id6779828510" }, { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.volleynetapp.volleynet" }],
    featured: false,
    award: "3 Pitch Grants",
  },
  {
    slug: "shelf-inventory",
    title: "Shelf Inventory",
    description: "Mobile app for restaurant inventory management built with Flutter and Firebase.",
    tech: ["Flutter", "Firebase", "Dart"],
    categories: ["Mobile"],
    images: ["/projects/shelf.png", "/projects/shelf2.png"],
    links: [{ label: "Live Site", url: "https://www.shelfapp.io/" }, { label: "Article", url: "https://michigansbdc.org/startups/shelf-llc/"}],
    featured: false,
    award: "2 Pitch Awards",
  },
  {
    slug: "nasa-bioexplorer",
    title: "NASA BioExplorer",
    description:
      "RAG chat assistant for space biology research papers, built for NASA Space Apps challenge.",
    tech: ["React", "Python", "RAG", "Supabase"],
    categories: ["Web Dev", "AI/ML", "Hackathon"],
    images: ["/projects/nasabioexplorer1.png", "/projects/nasabioexplorer2.png", "/projects/nasabioexplorer3.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/nasa-space-bio" }],
    featured: false,
  },
  {
    slug: "hackwmu-2024",
    title: "HackWMU 2024",
    description:
      "Water research tracking app - won 1st place at HackWMU 2024.",
    tech: ["Flutter", "Dart"],
    categories: ["Hackathon"],
    images: ["/projects/hackwmu3.png", "/projects/hackwmu1.png", "/projects/hackwmu2.png"],
    links: [],
    featured: false,
    award: "1st Place - HackWMU 2024",
  },
  {
    slug: "mwc3-python",
    title: "MWC3 2024 Python",
    description:
      "Competitive programming challenge - won 1st place at the MWC3 coding competition.",
    tech: ["Python", "Pandas"],
    categories: ["Hackathon"],
    images: ["/projects/mwc3python.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/mwc3-python" }],
    featured: false,
    award: "1st Place - MWC3 2024",
  },
  {
    slug: "minecraft-darts",
    title: "Minecraft Darts",
    description:
      "Hackathon-winning Minecraft mod adding a darts mini-game to the game.",
    tech: ["Java", "Minecraft"],
    categories: ["Hackathon"],
    images: ["/projects/darts.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/sprintdev-partygames" }],
    featured: false,
    award: "1st Place - sprint.dev 2025",
  },
  {
    slug: "flightbrief-ai",
    title: "FlightBrief AI",
    description:
      "AI-powered tool to generate flight log reports from plane numbers, built at the AI Localhost Hackathon.",
    tech: ["React", "OpenSky API", "Nebius LLM"],
    categories: ["AI/ML", "Hackathon"],
    images: ["/projects/flightbriefai1.png", "/projects/flightbriefai2.png", "/projects/flightbriefai3.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/localhost-flightbriefai" }],
    featured: false,
    award: "Top 5 - Localhost 2025",
  },
  {
    slug: "ecoclean",
    title: "EcoClean",
    description:
      "Sustainability challenge app built at the Bronco Sustainability Challenge.",
    tech: ["React", "Supabase"],
    categories: ["Web Dev", "Hackathon"],
    images: ["/projects/ecoclean1.png"],
    links: [{ label: "Live Site", url: "https://clean-cloud-karma.lovable.app/" }],
    featured: false,
    award: "Top 3 - Bronco 2026",
  },
  {
    slug: "qbronco",
    title: "qbronco.com",
    description: "Website build using Astro and Tailwind CSS.",
    tech: ["Astro", "Tailwind CSS"],
    categories: ["Web Dev"],
    images: ["/projects/qbronco.png"],
    links: [{ label: "Live Site", url: "https://www.qbronco.com/" }],
    featured: false,
  },
  {
    slug: "dsc-website",
    title: "DSC Website",
    description: "Website for Western Michigan University's Data Science Club.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    categories: ["Web Dev"],
    images: ["/projects/dsc.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/dsc-website-fork" }],
    featured: false,
  },
  {
    slug: "w1-website",
    title: "W1 Website",
    description: "Website build for a student organization using Next.js and Tailwind CSS.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    categories: ["Web Dev"],
    images: ["/projects/w1.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/w1-website-fork" }],
    featured: false,
  },
  {
    slug: "cae-bucks",
    title: "CAE Bucks Dashboard",
    description: "Internal leaderboard for IT team ticket rewards at the CAE Center.",
    tech: ["React", "Python", "Redmine API"],
    categories: ["IT Tools", "Web Dev"],
    images: ["/projects/caebucks1.png", "/projects/caebucks2.png"],
    links: [],
    featured: false,
  },
  {
    slug: "inventory-llm",
    title: "Inventory LLM Chatbot",
    description: "LLM-powered chatbot assistant for managing inventory queries.",
    tech: ["React", "Nebius LLM"],
    categories: ["Hackathon", "AI/ML"],
    images: ["/projects/inventoryllm.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/inventory-llm" }],
    featured: false,
  },
  {
    slug: "nfl-over-under",
    title: "NFL Over/Under ML Model",
    description: "Machine learning model for predicting NFL over/under outcomes.",
    tech: ["Python", "ML"],
    categories: ["AI/ML"],
    images: ["/projects/nflou.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/cs5821-nfl" }],
    featured: false,
  },
  {
    slug: "stilltasty-scraper",
    title: "StillTasty Scraper",
    description: "Web scraper for collecting food expiration data from StillTasty.",
    tech: ["Python"],
    categories: ["IT Tools"],
    images: ["/projects/stilltasty.png"],
    links: [{ label: "GitHub", url: "https://github.com/grcodeman/stilltasty-scraping" }],
    featured: false,
  },
];
