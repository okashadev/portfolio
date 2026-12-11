export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.zoforge.com"
).replace(/\/$/, "");

export const person = {
  name: "Okasha Hashim",
  role: "Full-Stack Web Developer",
  city: "Karachi",
  country: "Pakistan",
  timeZone: "Asia/Karachi",
  email: "ukashahashim231@gmail.com",
  whatsapp: "923253659353",
  github: "https://github.com/okashadev",
  linkedin: "https://linkedin.com/in/okasha-hashim-bb22832a3/",
  resume: "/okasha_hashim_resume.pdf",
} as const;

export const whatsappLink = `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(
  "Hi Okasha, I came across your portfolio and would like to get in touch!",
)}`;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export type Project = {
  id: string;
  index: string;
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number };
  art?: "bazaar" | "route";
  links?: { live?: string; source?: string; liveLabel?: string };
  note?: string;
};

export const projects: Project[] = [
  {
    id: "inkly",
    index: "01",
    title: "Inkly",
    kind: "Full-stack blogging platform",
    summary:
      "A blogging app with post management, bookmarks, author profiles and like/follow interactions. Responsive UI, Prisma on PostgreSQL, and automated CI/CD deploys on Vercel.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    image: {
      src: "/img/inkly_home_screen.png",
      alt: "Inkly home screen showing the blog feed",
      width: 1331,
      height: 715,
    },
    links: { live: "https://inkly-ecru.vercel.app/", source: "https://github.com/okashadev/Inkly" },
  },
  {
    id: "expense-tracker",
    index: "02",
    title: "Expense Tracker",
    kind: "Personal finance system",
    summary:
      "Category-based expense tracking with full CRUD, a dashboard with monthly spending analytics, and automated monthly insights generated through the Gemini API.",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript", "Gemini API"],
    image: {
      src: "/img/expense_tracker_dashboard.png",
      alt: "Expense Tracker dashboard with monthly spending charts",
      width: 1358,
      height: 607,
    },
    links: {
      live: "https://expensetracker.alwaysdata.net",
      source: "https://github.com/okashadev/expense_tracker",
      liveLabel: "View project",
    },
  },
  {
    id: "artabia",
    index: "03",
    title: "Artabia",
    kind: "Art marketplace platform",
    summary:
      "Worked across both sides of the product: a Laravel backend and admin panel, and Next.js interfaces for users and artists, connected through efficient API integrations.",
    stack: ["Laravel", "Next.js", "React", "REST APIs", "MySQL"],
    art: "bazaar",
    note: "Team project — no public link",
  },
  {
    id: "logistics",
    index: "04",
    title: "Logistics",
    kind: "Transport website & mobile API",
    summary:
      "Contributed to a Laravel transportation platform: frontend and backend features, plus building and tuning the REST APIs that power the companion mobile app.",
    stack: ["Laravel", "PHP", "REST APIs", "MySQL", "JavaScript"],
    art: "route",
    note: "Team project — no public link",
  },
];

export const stack = [
  {
    index: "01",
    title: "Interface",
    note: "What people see and touch",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    index: "02",
    title: "Server",
    note: "Logic, APIs, structure",
    items: ["PHP", "Laravel", "Node.js", "Express.js", "Socket.io", "REST APIs", "MVC architecture"],
  },
  {
    index: "03",
    title: "Data & tooling",
    note: "Where it lives and ships",
    items: ["PostgreSQL", "MySQL", "Prisma ORM", "Git", "GitHub", "Vercel"],
  },
] as const;

export const experience = {
  company: "iPlexSoft",
  type: "Full-time · On-site",
  place: "Karachi, Sindh",
  total: "1 yr 3 mos",
  roles: [
    {
      title: "Web Developer",
      period: "May 2024 — Jan 2025",
      duration: "9 mos",
      points: [
        "Built and maintained responsive web applications with Laravel, React.js, JavaScript, HTML, CSS and Bootstrap.",
        "Built and integrated REST APIs between the frontend and backend.",
        "Developed reusable frontend components and responsive interfaces.",
        "Handled database work and backend business logic in Laravel and MySQL.",
        "Collaborated on debugging and feature delivery across the team's web applications.",
      ],
      tags: ["Laravel", "Next.js", "React.js", "JavaScript", "REST APIs", "MySQL", "Tailwind CSS"],
    },
    {
      title: "Frontend Developer",
      period: "Nov 2023 — Apr 2024",
      duration: "6 mos",
      points: [
        "Designed and implemented clean, responsive layouts with HTML, CSS, JavaScript and Bootstrap.",
        "Created reusable React.js components and connected them to backend services.",
      ],
      tags: ["Laravel Blade", "React.js", "JavaScript", "HTML5/CSS3", "Bootstrap", "Tailwind CSS"],
    },
  ],
} as const;

export const marquee = [
  "Laravel",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "Socket.io",
  "REST APIs",
  "PostgreSQL",
  "MySQL",
  "Prisma",
  "Tailwind",
] as const;
