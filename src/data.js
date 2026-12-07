// ─────────────────────────────────────────────────────────────────────────────
// Portfolio content — sourced from "Sayali Thombare - Resume 2026".
// Edit here; the UI reads everything from this file.
// Screenshots live in /public/projects/<slug>.webp and <slug>-sm.webp
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Sayali Thombare",
  fullName: "Sayali Jayvant Thombare",
  role: "Full Stack Web Developer",
  focus: "PHP · Laravel · MySQL",
  location: "Navi Mumbai, Maharashtra",
  email: "thombare.sayali16@gmail.com",
  linkedin: "https://www.linkedin.com/in/sayali-thombare-j3002/",
  linkedinHandle: "sayali-thombare-j3002",
  github: "https://github.com/Sayali-JT0003",
  githubHandle: "Sayali-JT0003",
};

export const roles = [
  "Full Stack Web Developer",
  "Laravel Developer",
  "PHP Engineer",
  "CRM & Portal Builder",
  "Responsive UI Builder",
];

export const stats = [
  { value: 2, suffix: "+", label: "Years experience" },
  { value: 8, suffix: "", label: "Live projects" },
  { value: 5, suffix: "+", label: "Industries served" },
  { value: 8.48, decimals: 2, label: "B.E. CGPA" },
];

export const projects = [
  {
    slug: "diba-vision",
    title: "DiBa Vision",
    subtitle: "Social portal for jobs, business & government schemes",
    tag: "Social Portal",
    category: "app",
    period: "2026 – Present",
    status: "ongoing",
    featured: true,
    url: "https://dibavision.in/",
    domain: "dibavision.in",
    accent: "#f59e0b",
    summary:
      "A bilingual (Marathi / English) portal that brings local projects, jobs, supply requests, government schemes and training into one place, with free sign-up through mobile OTP.",
    highlights: [
      "Built the bilingual landing page, business start guide, schemes, events and legal pages.",
      "Admin WhatsApp inbox with reusable message templates on the WhatsApp Cloud API.",
      "Employment (Rojgar) module: OTP registration, job-seeker profile, jobs page and admin registrations list.",
    ],
    tech: ["Laravel 12", "PHP 8.2", "MySQL 8", "Tailwind CSS 4", "Alpine.js", "Redis Queue", "WhatsApp Cloud API", "PWA"],
  },
  {
    slug: "wise-home-crm",
    title: "Wise Home CRM",
    subtitle: "Real estate sales & marketing platform",
    tag: "CRM Platform",
    category: "app",
    period: "2024 – 2026",
    status: "live",
    featured: true,
    url: "https://crm.wisehome.in/",
    domain: "crm.wisehome.in",
    accent: "#3b82f6",
    summary:
      "The CRM the Wise Home sales team runs on: every lead, call and unit is tracked from the first enquiry to the final booking.",
    highlights: [
      "Developed inventory, booking and payment modules for the sales team.",
      "Telecalling lead management to capture call outcomes, follow-ups and lead quality.",
      "Project profiling with layouts, pricing and sales tracking so managers can follow every unit.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap 5", "JavaScript", "AJAX"],
  },
  {
    slug: "wise-partner-club",
    title: "Wise Partner Club",
    subtitle: "Channel partner booking & commission portal",
    tag: "Partner Portal",
    category: "app",
    period: "2026",
    status: "live",
    url: "https://partnerclub.wisehome.in/",
    domain: "partnerclub.wisehome.in",
    accent: "#eab308",
    summary:
      "A portal where channel partners register, explore ongoing and upcoming projects and book flats across projects.",
    highlights: [
      "Built in a team; I owned the booking and commission modules.",
      "Partners see project-wise bookings in one place.",
      "Shows the commission rate and amount for each successful booking.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap 5", "JavaScript"],
  },
  {
    slug: "wise-hrms-pms",
    title: "Wise Realty HRMS & PMS",
    subtitle: "HRMS, PMS & society document portal",
    tag: "HRMS + PMS",
    category: "app",
    period: "2024 – 2025",
    status: "live",
    url: "https://wise.panvelcity.in/",
    domain: "wise.panvelcity.in",
    accent: "#10b981",
    summary:
      "Internal platform for attendance, leave and salary, task tracking for employee documentation and a document portal for every housing society.",
    highlights: [
      "Built in a team: HRMS for attendance, leave and salary, plus a PMS for documentation tasks.",
      "Society document tracking with deadlines, reports and analytics.",
      "Generates a separate site with its own document portal for each society.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap 5", "Git"],
  },
  {
    slug: "saarathi-healthcare",
    title: "Saarathi Healthcare",
    subtitle: "Eylea vial request system",
    tag: "Healthcare",
    category: "app",
    period: "2025",
    status: "live",
    url: "https://e4upap.saarathiprojects.com/",
    domain: "e4upap.saarathiprojects.com",
    accent: "#0ea5e9",
    summary:
      "Patients request vials online; admins and counsellors approve or reject each request through role-based access.",
    highlights: [
      "Role-based approval flow for admins and counsellors.",
      "Request tracking, delivery updates and live vial status.",
      "Reports on order history and role-wise performance.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap 5", "JavaScript"],
  },
  {
    slug: "wise-home-website",
    title: "Wise Home",
    subtitle: "Residential projects website",
    tag: "Real Estate",
    category: "web",
    period: "2025 – 2026",
    status: "live",
    url: "https://wisehome.in/",
    domain: "wisehome.in",
    accent: "#c9a14a",
    summary:
      "Public website for Wise Home's current and upcoming residential projects, built to turn visitors into enquiries.",
    highlights: [
      "Pages for current and upcoming residential projects.",
      "Enquire Now lead forms across the site.",
      "News & media section for company updates.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap 5", "JavaScript"],
  },
  {
    slug: "wise-realty-website",
    title: "Wise Realty",
    subtitle: "Real estate advisory company website",
    tag: "Corporate",
    category: "web",
    period: "2025 – 2026",
    status: "live",
    url: "https://wiserealty.in/",
    domain: "wiserealty.in",
    accent: "#b08d57",
    summary:
      "Company website that presents Wise Realty's real estate advisory services and projects in a clean, editorial layout.",
    highlights: [
      "Home, about, services, projects and contact pages.",
      "Enquiry calls to action designed to bring in leads.",
      "Fast-loading, fully responsive layout.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
  },
  {
    slug: "devise-design",
    title: "Devise Design",
    subtitle: "Architecture & urban planning portfolio",
    tag: "Architecture",
    category: "web",
    period: "2026",
    status: "live",
    url: "https://devise.co.in/",
    domain: "devise.co.in",
    accent: "#d6b88a",
    summary:
      "Portfolio website for an architecture and urban planning firm, showing its services and residential and commercial work.",
    highlights: [
      "Home, about, services, portfolio and contact sections.",
      "Project showcase for residential and commercial work.",
      "Responsive layout with large, image-led sections.",
    ],
    tech: ["React", "HTML5", "CSS3", "JavaScript"],
  },
];

export const experience = {
  title: "Full Stack Web Developer (PHP / Laravel)",
  company: "Wise Realty",
  place: "Navi Mumbai",
  period: "Jul 2024 – Present",
  points: [
    "Build and maintain web applications for real estate, CRM, HR, healthcare and social sector clients, from database design to the final UI.",
    "Build Laravel back ends with MySQL, role-based access and admin panels, connected to responsive front ends in Blade, Bootstrap and Tailwind CSS.",
    "Designed and launched the Wise Home, Wise Realty and Devise Design company websites, focused on clear layouts, fast loading and lead enquiries.",
    "Integrate third-party services: WhatsApp Cloud API, mobile OTP login and AWS S3 file storage.",
    "Ship features through Git branches and reviewed pull requests, working closely with clients and the team.",
  ],
};

export const education = [
  {
    degree: "B.E. in Computer Science",
    school: "Pillai HOC College of Engineering & Technology, Rasayani",
    date: "May 2024",
    score: "CGPA 8.48",
  },
  {
    degree: "Diploma in Computer Engineering",
    school: "Pillai HOC College of Engineering & Technology, Rasayani",
    date: "Mar 2021",
    score: "91.94%",
  },
];

export const skills = [
  {
    group: "Backend",
    file: "backend.php",
    color: "#8892bf",
    items: ["PHP 8", "Laravel 9–12", "Eloquent ORM", "Blade", "REST APIs", "Webhooks", "Queues", "Policies & Middleware"],
  },
  {
    group: "Frontend",
    file: "frontend.js",
    color: "#f7df1e",
    items: ["HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap", "Tailwind CSS", "Alpine.js", "AJAX", "PWA"],
  },
  { group: "Database & Cloud", file: "database.sql", color: "#4f9cc4", items: ["MySQL", "Redis", "AWS S3", "Schema design", "Indexing"] },
  {
    group: "Integrations",
    file: "integrations.json",
    color: "#dcdcaa",
    items: ["WhatsApp Cloud API", "OTP login", "Spatie Permission", "DataTables", "Select2", "PDF generation"],
  },
  {
    group: "Tools & Practices",
    file: "tools.sh",
    color: "#89e051",
    items: ["Git", "GitHub", "Pull requests", "Code review", "Composer", "npm", "PHPUnit", "Laravel Pint", "VS Code", "XAMPP"],
  },
  { group: "AI Tools", file: "ai-tools.md", color: "#c586c0", items: ["Claude Code", "Claude AI", "ChatGPT", "DeepSeek", "Perplexity"] },
];
