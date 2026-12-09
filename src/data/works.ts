export type WorkTier = "featured" | "experiment";

export type Work = {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  fullDescription?: string;
  role: string;
  year: string;
  status?: string;
  technologies: string[];
  tags: string[];
  features?: string[];
  responsibilities?: string[];
  problem?: string;
  solution?: string;
  outcome?: string;
  lessons?: string[];
  githubUrl?: string;
  liveUrl?: string;
  figmaUrl?: string;
  image: string;
  logo: string;
  featured: boolean;
  tier: WorkTier;
  verify?: string[];
};

export const works: Work[] = [
  {
    title: "My Steward",
    slug: "my-steward",
    category: "FinTech / Financial Companion",
    shortDescription:
      "Steward is a financial companion that helps people understand their financial reality, plan deliberately, and make explainable decisions that support their long-term wellbeing.",
    description:
      "Steward is a financial companion that helps people understand their financial reality, plan deliberately, and make explainable decisions that support their long-term wellbeing.",
    fullDescription:
      "Steward is a financial companion that helps people understand their financial reality, plan deliberately, and make explainable decisions that support their long-term wellbeing.",
    role: "Director & Product Engineer",
    year: "2026",
    status: "Active Development",
    technologies: [
      "Node.js 24+",
      "Python 3.13+",
      "PostgreSQL 16+",
      "Redis 7+",
      "Docker",
    ],
    tags: [
      "Node.js 24+",
      "Python 3.13+",
      "PostgreSQL 16+",
      "Redis 7+",
      "Docker",
    ],
    image: "/assets/images/landing/demo/mysteward.png",
    logo: "/assets/images/logo/logo-2.svg",
    featured: true,
    tier: "featured",
  },
  {
    title: "G Design",
    slug: "g-design",
    category: "Creative Agency Platform / Full-Stack Product Development",
    shortDescription:
      "A digital platform transforming creative agency services into a structured online experience, with service exploration, project requests, and a centralized admin dashboard.",
    description:
      "A digital platform for G DESIGN that transforms creative agency services into a structured online experience, allowing visitors to explore services and submit project requests while administrators manage services, content, requests, and operational workflows through a centralized dashboard.",
    fullDescription:
      "I designed and developed the G DESIGN Creative Agency Platform across both frontend and backend layers, including the database architecture, administration system, service-request workflow, CMS functionality, validation, security controls, and production deployment. The result is a structured digital platform through which visitors can explore creative services and submit project requests while administrators manage services, content, requests, and operational activities from a centralized dashboard.",
    role: "Full-Stack Web Developer & UI/UX Designer",
    year: "2025",
    status: "Production Deployment / Final Verification",
    technologies: [
      "HTML5",
      "CSS3",
      "SCSS",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "GSAP",
      "ScrollTrigger",
      "Swiper.js",
      "Font Awesome",
      "PHP 8.1+",
      "REST API",
      "PDO",
      "Apache",
      "MySQL / MariaDB",
      "cPanel",
      "Git",
      "GitHub",
    ],
    tags: ["Full-Stack", "PHP", "CMS", "Agency", "MySQL"],
    responsibilities: [
      "Designed overall G DESIGN platform structure and user experience",
      "Designed landing page",
      "Designed service presentation",
      "Designed service request / quote workflow",
      "Designed responsive desktop and mobile layouts",
      "Designed admin dashboard interface",
      "Designed branding, typography, navigation, cards, forms, and interactive UI components",
      "Designed content structure for Branding, Graphic Design, Printing, Content Creation, Creative Strategy, and Art Direction",
      "Developed complete responsive frontend",
      "Developed dynamic service-request and quote form",
      "Built custom PHP REST API",
      "Designed MySQL database and schema",
      "Implemented request submission and validation",
      "Implemented file attachment/upload functionality",
      "Implemented admin authentication",
      "Built protected dashboard",
      "Implemented request management and status workflow",
      "Built service and catalog CMS",
      "Built site content CMS",
      "Built case-study CMS",
      "Built blog CMS",
      "Implemented API routing",
      "Implemented server-side validation",
      "Managed production deployment and hosting configuration",
    ],
    liveUrl: "https://gdesign.co.tz",
    image: "/assets/images/landing/demo/gdesign-ui.png",
    logo: "/assets/images/logo/logo-2.svg",
    featured: true,
    tier: "featured",
  },
  {
    title: "VentasPro",
    slug: "ventaspro",
    category: "Business Management / POS / Product Engineering",
    shortDescription:
      "An offline-first business operating system designed to support business management and point-of-sale workflows.",
    description:
      "An offline-first business operating system designed to support business management and point-of-sale workflows.",
    role: "UI/UX Designer & Frontend Developer",
    year: "2025",
    status: "Production",
    technologies: [
      "Flutter",
      "RESTful APIs",
    ],
    tags: ["Flutter", "Mobile", "POS", "Business Management"],
    responsibilities: [
      "Designed mobile application UI/UX",
      "Designed authentication flows",
      "Designed user onboarding",
      "Designed POS and checkout experience",
      "Designed user journeys",
      "Designed screen layouts",
      "Designed interaction patterns",
      "Designed visual interface experience",
      "Developed frontend implementation of the Ventas mobile application UI",
    ],
    liveUrl: "https://ventaspro.site/",
    image: "/assets/images/landing/demo/ventas-ui.png",
    logo: "/assets/images/logo/logo-2.svg",
    featured: true,
    tier: "featured",
  },
  {
    title: "Survey App",
    slug: "survey-app",
    category: "Web Application / TypeScript",
    shortDescription:
      "A React + TypeScript survey builder with a Google Apps Script backend and multi-language support.",
    description:
      "A questionnaire/survey application supporting multiple question types and language switching, backed by a Google Apps Script service.",
    role: "Frontend developer",
    year: "2025",
    status: "Public repository",
    technologies: ["React", "TypeScript", "Vite", "Google Apps Script"],
    tags: ["React", "TypeScript", "Survey"],
    githubUrl: "https://github.com/gidionmlay/survey",
    image: "TODO: ADD REAL PROJECT SCREENSHOT",
    logo: "/assets/images/logo/logo-2.svg",
    featured: false,
    tier: "experiment",
  },
  {
    title: "Road Measure",
    slug: "road-measure",
    category: "Web Application / React",
    shortDescription:
      "A React administration platform for managing road standards, measurements, organizations, and projects.",
    description:
      "An admin platform for road measurement data with organizations, projects, standards, reviewer assignment, and activity tracking.",
    role: "Frontend developer",
    year: "2025",
    status: "Public repository",
    technologies: ["React", "JavaScript", "Vite"],
    tags: ["React", "Admin", "Data"],
    githubUrl: "https://github.com/gidionmlay/road-measure",
    image: "TODO: ADD REAL PROJECT SCREENSHOT",
    logo: "/assets/images/logo/logo-2.svg",
    featured: false,
    tier: "experiment",
  },
  {
    title: "Cabo Craft",
    slug: "cabo-craft",
    category: "E-commerce / PHP",
    shortDescription:
      "A PHP-based shop and e-commerce site with product catalog and services pages.",
    description:
      "A PHP e-commerce/website project with a product catalog, detail pages, and services pages.",
    role: "Web developer",
    year: "2025",
    status: "Public repository",
    technologies: ["PHP", "HTML", "CSS", "Bootstrap"],
    tags: ["PHP", "E-commerce"],
    githubUrl: "https://github.com/gidionmlay/cabo-craft",
    image: "TODO: ADD REAL PROJECT SCREENSHOT",
    logo: "/assets/images/logo/logo-2.svg",
    featured: false,
    tier: "experiment",
  },
];

export const featuredWorks = works.filter((w) => w.tier === "featured");
export const experimentWorks = works.filter((w) => w.tier === "experiment");
