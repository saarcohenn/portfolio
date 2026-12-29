// Everything the page says lives here, so updating the site is editing one file.

declare const __RESUME_VERSION__: string; // set in vite.config.ts

export const profile = {
  name: "Saar Cohen",
  role: "Full Stack AI Engineer",
  location: "Tel Aviv",
  timeZone: "Asia/Jerusalem",
  email: "saar.cohenn@gmail.com",
  resume: `Saar_Cohen_Resume.pdf?v=${__RESUME_VERSION__}`,
  links: {
    github: "https://github.com/saarcohenn",
    linkedin: "https://www.linkedin.com/in/saarcohenn/",
  },
};

export type Project = {
  id: "cotrainer" | "oshit" | "tripplanner" | "havana";
  name: string;
  kicker: string;
  summary: string;
  points: string[];
  stack: string[];
  tags: string[];
  year: string;
  href?: string;
  hrefLabel?: string;
};

export const projects: Project[] = [
  {
    id: "havana",
    name: "Havana Hub",
    kicker: "In production · used daily",
    summary:
      "The apps that run a Latin dance club in Tel Aviv. One sign-in, one dashboard, and each tool plugs in as a module that wears the same theme.",
    points: [
      "Havana Desk: every dancer from first enquiry to sign-up, payment and attendance, live for the whole team",
      "Latin Events: birthday bookings with per-night rules enforced in Postgres, so two people never take the last place",
      "Hebrew, English and Spanish, right-to-left, light and dark, roles enforced by row-level security",
      "A read-only MCP server, with a key per client, so the club's bots can ask what is on today",
    ],
    stack: ["TypeScript", "React 19", "Supabase", "Postgres", "MCP", "Netlify"],
    tags: ["Private", "Multi-language"],
    year: "2026",
  },
  {
    id: "cotrainer",
    name: "CoTrainer",
    kicker: "Open source · self-hosted",
    summary:
      "A fitness and nutrition log for the phone, in Hebrew and English. It has no AI of its own: you connect the agent you already use, and decide what it may do.",
    points: [
      "Its own MCP server: an agent can propose a meal, a class or a schedule change, and nothing counts until you approve it",
      "Every permission is a separate switch, and the app lists what each agent did",
      "Strength, dance, yoga, walks and swims in one log, with food data from the Israeli Ministry of Health",
    ],
    stack: ["TypeScript", "React", "Express", "SQLite", "MCP", "Docker"],
    tags: ["Open source", "MCP"],
    year: "2026",
    href: "https://github.com/saarcohenn/cotrainer",
    hrefLabel: "GitHub",
  },
  {
    id: "tripplanner",
    name: "TripPlanner",
    kicker: "Open source · self-hosted",
    summary:
      "A travel planner that turns the places you chose into a realistic day-by-day schedule. It never suggests new places: it tells you what to drop, when to rest and when to set the alarm.",
    points: [
      "Bring your own LLM key: Anthropic, OpenAI, Gemini or OpenRouter",
      "A per-day review cached against a fingerprint of the day, so it knows when it is stale",
      "One docker compose up, and all data stays in your own volume",
    ],
    stack: ["TypeScript", "React", "Vite", "Leaflet", "SQLite", "Docker"],
    tags: ["Open source", "LLM"],
    year: "2026",
    href: "https://github.com/saarcohenn/tripplanner",
    hrefLabel: "GitHub",
  },
  {
    id: "oshit",
    name: "Osh.it",
    kicker: "Open source · self-hosted",
    summary:
      "An expense tracker built for how money actually moves in Israel. Feed it your bank's Excel export and it shows what you pay for, what is unavoidable and where to cut.",
    points: [
      "Reads the bi-monthly rhythm of utility bills and shows their true monthly cost",
      "Tracks instalments (תשלומים) you have committed to but not yet paid",
      "Claude agents report on your spending with a closed set of tools: they can't change your data, and every run has a step limit and a recorded cost",
    ],
    stack: ["TypeScript", "React", "Express", "Claude API", "SQLite", "Docker"],
    tags: ["Open source", "Hebrew · English"],
    year: "2026",
    href: "https://github.com/saarcohenn/oshit",
    hrefLabel: "GitHub",
  },
];

// Smaller work, one line under the projects.
export const alsoBuilt =
  "Also: a Hebrew-first website for a personal trainer, with a custom content editor. Next.js, Tailwind, GSAP and Supabase.";

export const about = {
  lead:
    "I build AI products end to end: the interface people touch, the agents and tools behind it, and the caching, queues and pipelines that keep it all running.",
  body: [
    "In my own apps agents propose and people approve: an agent can suggest a meal in CoTrainer or report on spending in Osh.it, but it can't change what you recorded.",
    "Before Yedioth I spent two years at Marvell automating chip validation, and before that I served in Unit 8200, where I later became a commander and team lead in the reserves.",
    "My side projects are small apps people run on their own machines, made for Hebrew and English. A Tel Aviv dance club runs its courses and events on one of them.",
  ],
};

export type Role = {
  when: string;
  title: string;
  place: string;
  detail: string;
  points?: string[];
  diagram?: boolean;
};

export const experience: Role[] = [
  {
    when: "2021 – Now",
    title: "Senior software engineer",
    place: "YIT · Yedioth Tech",
    diagram: true,
    detail:
      "AI, backend and infrastructure for the platform behind Ynet and Calcalist. Joined as a back-end developer in October 2021, senior since October 2024.",
    points: [
      "Built the GenAI platform inside the CMS: one provider-agnostic layer for article summaries, SEO titles and descriptions, tag suggestions, proofreading, read-aloud and image enhancement, saving editors 100+ hours a week",
      "Build MCP servers for internal services, so Grok and other AI agents can work with the company's tools",
      "Fixed a CI/CD process where database migrations kept getting stuck: built an internal tool with a web UI and REST API that rolls schema changes out across PostgreSQL, OracleDB and MongoDB, cutting maintenance time by 70%",
      "Own the Django CMS and the server-side page generator serving 2M+ requests a day; multi-layer caching (Varnish, Akamai, Cloudflare) cut page generation time by 90%",
      "Led the company-wide move from VMware to Docker and AWS ECR with zero production downtime, and rolled out CI/CD team by team",
      "Designed a secure file submission pipeline for investigative reporters, and event-driven queues on RabbitMQ",
      "Mentor 5+ junior and mid-level engineers",
    ],
  },
  {
    when: "2019 – 2021",
    title: "Chip validation automation engineer",
    place: "Marvell Semiconductor",
    detail:
      "Automated Python and Cython validation suites for chip and control-pipe features that removed 95% of manual testing, and owned board pipeline features end to end.",
  },
  {
    when: "2016 – 2019",
    title: "B.Sc. Computer Science",
    place: "Holon Institute of Technology",
    detail:
      "Graduated with a GPA of 90. Later courses: Data Science & Full Stack at John Bryce (2021) and Architecting on AWS (2022).",
  },
  {
    when: "2012 – 2015",
    title: "IT & automation",
    place: "Unit 8200",
    detail:
      "IT support and Python automation tools during my service. In the reserves, commander and team lead in IT and networking.",
  },
];

// A plain name is one chip; a group opens on hover or tap and lists its tools.
export const stack: (string | { label: string; items: string[] })[] = [
  "Python",
  "Django",
  "FastAPI",
  "TypeScript",
  "Node.js",
  "React",
  "Next.js",
  { label: "LLM APIs", items: ["Claude", "OpenAI", "Gemini", "OpenRouter"] },
  "MCP servers",
  "AI agents",
  {
    label: "AWS tools",
    items: ["Lambda", "SQS", "EventBridge", "API Gateway", "RDS", "S3", "ECR", "SSM", "Secrets Manager", "CloudWatch"],
  },
  "Docker",
  "RabbitMQ",
  "Redis",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
];
