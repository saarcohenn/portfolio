// Everything the page says lives here, so updating the site is editing one file.

export const profile = {
  name: "Saar Cohen",
  role: "Full-stack engineer",
  location: "Tel Aviv",
  timeZone: "Asia/Jerusalem",
  email: "saar.cohenn@gmail.com",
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
    "I write software that people run themselves. One container, one database file, and your data stays on your own machine.",
  body: [
    "I care about apps that solve a real, everyday problem well, in Hebrew and English, right-to-left included. Before that I served in Unit 8200 and worked in the Israeli high-tech industry, building test and management systems for communication hardware.",
    "Off the keyboard I teach salsa, which is how a dance club ended up running on my code.",
  ],
};

export type Role = {
  when: string;
  title: string;
  place: string;
  detail: string;
};

// TODO: refresh from Saar's current resume.
export const experience: Role[] = [
  {
    when: "Now",
    title: "Full-stack engineer",
    place: "Independent · open source",
    detail:
      "Building Osh.it and TripPlanner in the open, and Havana Hub for a Tel Aviv dance club.",
  },
  {
    when: "2019 – 2020",
    title: "Python developer",
    place: "Marvell",
    detail:
      "Management and test systems for communication products: Secure Boot at SoC level, traffic mirroring at board level, REST, TCP/IP and WebSockets.",
  },
  {
    when: "2016 – 2019",
    title: "B.Sc. Computer Science",
    place: "Holon Institute of Technology",
    detail: "Graduated with a GPA of 90.",
  },
  {
    when: "2012 – 2015",
    title: "Project manager & system admin",
    place: "Unit 8200",
    detail:
      "Owned projects from inception to closure, led the team's work plans and training, and wrote Python automation tools.",
  },
];

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Python",
  "PostgreSQL",
  "Supabase",
  "SQLite",
  "Docker",
  "Vite",
  "Vitest",
  "GitHub Actions",
  "Netlify",
];
