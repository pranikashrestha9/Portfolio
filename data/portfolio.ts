export const navItems = [
  { code: "001", label: "PROFILE", href: "#top" },
  { code: "002", label: "BIOGRAPHY", href: "#about" },
  { code: "003", label: "PRINCIPLES", href: "#principles" },
  { code: "004", label: "METRICS", href: "#metrics" },
  { code: "005", label: "EXPERIENCE", href: "#experience" },
  { code: "006", label: "PROJECTS", href: "#projects" },
  { code: "007", label: "SKILLS", href: "#skills" },
  { code: "008", label: "EDUCATION", href: "#education" },
  { code: "009", label: "CONTACT", href: "#contact" },
] as const;

export const experience = [
  {
    role: ".NET Developer",
    company: "InsurTech Nepal Pvt. Ltd.",
    period: "August 2025 – Present",
    code: "SYS_01",
    highlights: [
      "Contributed to the Core Insurance and Micro Insurance systems.",
      "Built and maintained RESTful APIs with ASP.NET Core and Entity Framework.",
      "Worked on backend logic, data handling, and insurance workflow integration.",
      "Helped debug production issues and improve performance.",
      "Collaborated on modular, scalable system design.",
    ],
  },
  {
    role: ".NET Intern",
    company: "Uranus Tech Nepal Pvt. Ltd.",
    period: "March 2025 – June 2025",
    code: "SYS_02",
    highlights: [
      "Designed, developed, and deployed applications with .NET Core and ASP.NET Web API.",
      "Collaborated on banking and microfinance software.",
    ],
  },
] as const;

export type Project = {
  title: string;
  description: string;
  tags: string[];
  code: string;
  repoUrl?: string;
  demoUrl?: string;
};

export const projects: readonly Project[] = [
  {
    title: "Learning Management System",
    description:
      "Registration, course management, assignment uploads, and progress tracking, backed by Microsoft SQL Server.",
    tags: ["Microsoft SQL Server"],
    code: "PRJ_01",
  },
  {
    title: "University Food Ordering System",
    description:
      "Food selection, order processing, payment workflows, and sales tracking built with Java, OOP, and file handling.",
    tags: ["Java", "OOP", "File Handling"],
    code: "PRJ_02",
  },
  {
    title: "Diabetes Management System",
    description: "RESTful APIs and data handling with MS SQL Server, deployed on AWS.",
    tags: ["Node.js", "RESTful APIs", "MS SQL Server", "AWS"],
    code: "PRJ_03",
  },
];

export const principles = [
  "Build with clarity",
  "Reduce unnecessary complexity",
  "Design reusable systems",
  "Prioritize speed and usability",
  "Ship stable and maintainable solutions",
  "Think in components, not pages",
] as const;

export const metrics = [
  { value: "02", label: "INDUSTRY ROLES" },
  { value: "03", label: "SELECTED PROJECTS" },
  { value: "05", label: "LANGUAGES" },
  { value: "05", label: "SKILL MODULES" },
  { value: "<24H", label: "RESPONSE TIME" },
  { value: "GMT+5:45", label: "KATHMANDU, NP" },
] as const;

export const skillGroups = [
  { title: "Languages", items: ["C#", "Java", "Python", "C", "JavaScript"] },
  { title: "Frameworks", items: ["ASP.NET Core", "ASP.NET Web API", ".NET Web Forms"] },
  {
    title: "Concepts",
    items: ["OOP", "SOLID", "REST", "HTTP", "JSON", "API integration", "SDLC", "Clean code"],
  },
  {
    title: "Databases & Tools",
    items: ["MSSQL", "SSMS", "MySQL", "GitHub", "AWS", "Linux"],
  },
] as const;

export const education = {
  degree: "BSc in Computer Science",
  school: "Lord Buddha Education Foundation",
  affiliation: "Affiliated with Asia Pacific University",
  period: "2023 – Present",
} as const;

export const contact = {
  email: "pranikashrestha9@gmail.com",
  linkedinLabel: "linkedin.com/in/pranika69",
  linkedinUrl: "https://linkedin.com/in/pranika69",
} as const;
