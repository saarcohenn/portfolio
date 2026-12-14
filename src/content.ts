// Everything the page says lives here, so updating the site is editing one file.

export const profile = {
  name: "Saar Cohen",
  role: "Senior backend & infrastructure engineer",
  location: "Tel Aviv",
  timeZone: "Asia/Jerusalem",
  email: "saar.cohenn@gmail.com",
  resume: "Saar_Cohen_Resume.pdf",
  links: {
    github: "https://github.com/saarcohenn",
    linkedin: "https://www.linkedin.com/in/saohen",
  },
};

export type Project = {
  id: "oshit" | "tripplanner" | "havana" | "may";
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
    ],
    stack: ["TypeScript", "React 19", "Supabase", "Postgres", "Netlify"],
    tags: ["Private", "Multi-language"],
    year: "2026",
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
      "Renames truncated merchant names once, everywhere, for every future import",
    ],
    stack: ["TypeScript", "React", "Express", "SQLite", "Docker"],
    tags: ["Open source", "Hebrew · English"],
    year: "2026",
    href: "https://github.com/saarcohenn/oshit",
    hrefLabel: "GitHub",
  },
  {
    id: "may",
    name: "May Gur Arie",
    kicker: "Client work",
    summary:
      "A Hebrew-first site for a personal trainer and salsa instructor, with Backstage: her own editor for pages, photos and scroll motion, with drafts and one-click publish.",
    points: [
      "Every page is a list of sections she can add, reorder, hide and restyle",
      "Photos resized in the browser before upload, with a focus point and blur placeholder",
      "Scroll motion per section: still, calm, playful or game",
    ],
    stack: ["Next.js 16", "Tailwind 4", "GSAP", "Supabase"],
    tags: ["Client", "RTL"],
    year: "2026",
  },
];

export const about = {
  lead:
    "I like systems that quietly carry a lot of weight: the page that has to render for millions, the queue that must not drop a job, the migration nobody should notice.",
  body: [
    "For over seven years I've designed and owned production systems in Python. At Yedioth Tech I work on the platform behind Ynet and Calcalist: the CMS, the server-side page generator, the AWS services around them, and lately the layer that connects it all to LLMs.",
    "Outside the day job I build self-hosted apps in TypeScript and React, made for Hebrew and English from the first line. Off the keyboard I teach salsa, which is how a dance club ended up running on my code.",
  ],
};

export type Role = {
  when: string;
  title: string;
  place: string;
  detail: string;
  points?: string[];
};

export const experience: Role[] = [
  {
    when: "2021 – Now",
    title: "Senior software engineer",
    place: "YIT · Yedioth Tech",
    detail:
      "Backend and infrastructure for the platform behind Ynet and Calcalist. Joined as a back-end developer in October 2021, senior since October 2024.",
    points: [
      "Own Tamka, the Django CMS, and the server-side page generator serving 2M+ requests a day; multi-layer caching (Varnish, Akamai, Cloudflare) cut page generation time by 90%",
      "Led the company-wide move from VMware to Docker and AWS ECR, with new CI/CD for every team and zero production downtime",
      "Built a provider-agnostic GenAI layer for the CMS: summaries, SEO, spell checking and tags, saving editors 100+ hours a week",
      "Built Data Sage, a schema migration platform across PostgreSQL, OracleDB and MongoDB that cut maintenance time by 70%",
      "Designed a secure file submission pipeline for investigative reporters, and event-driven queues on RabbitMQ",
      "Mentor junior and mid-level engineers",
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
    when: "2016 – 2022",
    title: "B.Sc. Computer Science, and two certifications",
    place: "HIT · AWS · John Bryce",
    detail:
      "B.Sc. from Holon Institute of Technology (GPA 90), Data Science & Full Stack at John Bryce (2021, grade 100), Architecting on AWS (2022, grade 100).",
  },
  {
    when: "2012 – 2015",
    title: "IT & networking team lead",
    place: "Unit 8200",
    detail:
      "Commanded a 10-person team responsible for mission-critical infrastructure, and led a 4-person rapid-response unit that kept it at 100% uptime.",
  },
];

export const stats = [
  { value: 2, suffix: "M+", label: "page requests a day on systems I own" },
  { value: 90, suffix: "%", label: "less page generation time after the caching rework" },
  { value: 100, suffix: "+", label: "editorial hours saved every week by the GenAI layer" },
  { value: 0, suffix: "", label: "minutes of downtime moving every team to Docker" },
];

export const stack = [
  "Python",
  "Django",
  "FastAPI",
  "TypeScript",
  "Node.js",
  "React",
  "AWS Lambda · SQS · RDS · ECR",
  "Docker",
  "RabbitMQ",
  "Redis",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "LLM integration",
];
