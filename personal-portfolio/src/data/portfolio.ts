export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface Pillar {
  number: string;
  title: string;
  description: string;
  icon: "cloud" | "layers" | "trending";
}

export interface FeaturedPreview {
  id: string;
  number: string;
  title: string;
  summary: string;
  tag: string;
  visualType: "multi-tenant" | "iot" | "capi";
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  role: string;
  stack: string[];
  challenge: string;
  architecture: string;
  outcome: string;
  metrics: string[];
  visualType: "multi-tenant" | "iot" | "capi" | "media";
  isBonus?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  badge?: string;
  whoItsFor: string;
  deliverables: string[];
  inquiryOption: string;
}

export interface SkillCategory {
  id: string;
  icon: "cloud" | "cpu" | "globe" | "chart" | "film";
  title: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  projectName: string;
  title: string;
  category: "Full-Stack" | "Frontend" | "IoT & Systems";
  categoryLabel: string;
  role: string;
  duration: string;
  description: string;
  whatItIs: string;
  techStack: string[];
  keyFeatures: string[];
  challenges: string;
  myContribution: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export const SITE_CONFIG = {
  brandName: "Hasan Habib.",
  fullName: "Hasan Habib",
  roleLine:
    "Senior DevOps Engineer, System Architect & Full-Stack Growth Developer",
  location: "Dhaka, Bangladesh — Working Globally",
  locationShort: "Dhaka, Bangladesh (Available for Remote & International Contracts)",
  email: "habib899161@gmail.com",
  whatsappNumber: "+8801969791730",
  whatsappUrl:
    "https://wa.me/8801969791730?text=Hi%2C%20I%27d%20like%20to%20book%20a%20quick%20audit%20or%20discuss%20a%20project.",
  siteUrl: "https://hasan.plastid-group.cloud",
  socials: {
    linkedin: "https://linkedin.com/in/shah-md-hasan-habib",
    github: "https://github.com/hasanhabib16011998",
    upwork: "https://www.upwork.com/freelancers/~01062df5dc64524d8a?mp_source=share",
    fiverr: "https://www.fiverr.com/plastid_it",
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "My Works", href: "#works", id: "works" },
  { label: "My Projects", href: "#projects", id: "projects" },
  { label: "My Services", href: "#services", id: "services" },
  { label: "My Skills", href: "#skills", id: "skills" },
  { label: "Contact Me", href: "#contact", id: "contact" },
];

export const HERO_DATA = {
  eyebrow: "SENIOR DEVOPS ENGINEER • SYSTEM ARCHITECT • FULL-STACK & GROWTH",
  headlineStart: "I Bridge Core Systems Engineering and",
  headlineAccent: "Revenue Growth.",
  subheadline:
    "Most developers build fast apps but leave ad attribution and SEO broken. Most marketers freeze the moment they touch custom code or a Linux server. With 4+ years of production experience, I architect resilient cloud infrastructure, scalable Next.js applications, and 100% server-side analytics.",
  primaryCta: { label: "Explore My Work", href: "#works" },
  secondaryCta: { label: "View Services", href: "#services" },
  trustStrip: [
    "4+ Years Production Experience",
    "EEE Graduate (EWU)",
    "4 Live Brands on 1 Hardened VPS",
    "95+ PageSpeed & Zero-Drop Analytics",
  ],
};

export const WHAT_I_DO: Pillar[] = [
  {
    number: "01",
    title: "Cloud & DevOps Hardening",
    description:
      "Linux administration, Docker containerization, CI/CD pipelines, automated S3/R2 backups, and 24/7 Prometheus & Grafana telemetry.",
    icon: "cloud",
  },
  {
    number: "02",
    title: "Full-Stack & System Design",
    description:
      "Scalable Next.js & PayloadCMS web ecosystems, high-concurrency backends (NestJS, Django, PostgreSQL, Redis), and resilient payment webhooks.",
    icon: "layers",
  },
  {
    number: "03",
    title: "Technical Growth & Web Analytics",
    description:
      "Server-Side GTM, Meta Conversions API (CAPI) deduplication, GA4 funnels, and AI-Search readiness (sitemap.ts, robots.txt, llms.txt).",
    icon: "trending",
  },
];

export const FEATURED_PREVIEWS: FeaturedPreview[] = [
  {
    id: "multi-tenant-ecosystem",
    number: "01",
    title: "Multi-Tenant Commercial Infrastructure",
    summary: "4 live brands running on one memory-isolated Linux VPS.",
    tag: "70% Lower Cloud Cost",
    visualType: "multi-tenant",
  },
  {
    id: "iot-ecommerce-infra",
    number: "02",
    title: "IoT Hardware & High-Concurrency E-Commerce",
    summary:
      "4 years of MQTT telemetry, inventory software, and bKash/SSLCommerz webhooks.",
    tag: "24/7 Zero-Drop Telemetry",
    visualType: "iot",
  },
  {
    id: "nextjs-capi-ai-seo",
    number: "03",
    title: "Next.js Server-Side CAPI & AI-SEO Engine",
    summary:
      "Eliminating 20%+ ad attribution loss and enabling generative AI indexing.",
    tag: "100% Event Visibility",
    visualType: "capi",
  },
];

export const CTA_BANNER = {
  headline:
    "Need a Senior Engineer Who Understands Both Servers and Business Metrics?",
  copy: "Whether you are scaling an e-commerce platform, rescuing an AI-built prototype for production, or fixing leaky conversion tracking, let’s talk.",
  ctaLabel: "Get in Touch",
  ctaHref: "#contact",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "multi-tenant-ecosystem",
    number: "01",
    title: "Multi-Tenant Commercial Web Ecosystem (4 Brands, 1 Hardened Server)",
    role: "Principal System Architect & Full-Stack Developer",
    stack: [
      "Next.js (App Router)",
      "PayloadCMS",
      "PostgreSQL",
      "Docker",
      "Nginx",
      "Cloudflare R2 / S3",
    ],
    challenge:
      "Running separate servers and CMS dashboards for multiple companies multiplies hosting costs and fragments content operations.",
    architecture:
      "Engineered four standalone Next.js frontends—spanning Interior Architecture (Plastid Interior), Real Estate, Heavy Construction, and Tech (Plastid Digital / Ankur Labs)—powered by a single centralized PayloadCMS and PostgreSQL backend on a memory-isolated 4GB Linux VPS with automated offsite media storage and daily pg_dump snapshots.",
    outcome:
      "70% reduction in cloud overhead, 95+ Google PageSpeed scores, and <3.2GB total RAM usage across all four production brands.",
    metrics: ["70% Cost Reduction", "95+ PageSpeed", "<3.2GB RAM / 4 Brands"],
    visualType: "multi-tenant",
  },
  {
    id: "iot-ecommerce-infra",
    number: "02",
    title: "Enterprise IoT Telemetry & E-Commerce Infrastructure",
    role: "Senior DevOps Engineer & System Designer (4 Years)",
    stack: [
      "Linux",
      "AWS",
      "DigitalOcean",
      "Docker",
      "MQTT",
      "Python",
      "Django",
      "PostgreSQL",
      "Prometheus",
      "Grafana",
      "bKash & SSLCommerz APIs",
    ],
    challenge:
      "Managing real-time hardware communication for smart sanitary napkin vending machines alongside high-volume e-commerce, mobile app releases, and prepaid mobile payments without downtime or dropped orders.",
    architecture:
      "Architected end-to-end cloud infrastructure, MQTT message brokers, real-time Grafana/Prometheus monitoring with Telegram crash alerts, custom inventory management dashboards, and idempotent payment webhook listeners with retry queues.",
    outcome:
      "Reliable 24/7 hardware telemetry, zero dropped transactions on payment timeouts, and automated database recovery.",
    metrics: ["24/7 MQTT Uptime", "0 Dropped Payments", "Auto DB Recovery"],
    visualType: "iot",
  },
  {
    id: "nextjs-capi-ai-seo",
    number: "03",
    title: "Next.js Server-Side Attribution & AI-SEO Implementation",
    role: "Technical Growth & Web Analytics Engineer",
    stack: [
      "Next.js App Router",
      "Server-Side GTM",
      "Meta Conversions API (CAPI)",
      "GA4",
      "Google Search Console",
      "llms.txt",
    ],
    challenge:
      "Browser-only pixels lose 15–25% of purchase data due to iOS privacy updates and ad blockers, while modern Next.js apps often lack structured metadata for AI search engines.",
    architecture:
      "Implemented Server-Side GTM pipelines with Meta CAPI event_id deduplication, custom GA4 conversion funnels, dynamic sitemap.ts/robots.ts, and an llms.txt index.",
    outcome:
      "Restored full conversion visibility for paid ad campaigns and enabled direct brand citation across ChatGPT, Perplexity, and Google.",
    metrics: ["+20% Recovered Events", "Deduplicated CAPI", "AI-Search Ready"],
    visualType: "capi",
  },
  {
    id: "creative-media-production",
    number: "04",
    title: "Creative & Media Production (Bonus Personal Highlight)",
    role: "Co-Director, Screenwriter & Video Editor",
    stack: [
      "Screenwriting",
      "Video Editing",
      "Cinematography",
      "YouTube Strategy",
      "Google Flow AI Video",
    ],
    challenge:
      "Bridging technical engineering rigor with compelling visual storytelling that actually captures and retains audience attention online.",
    architecture:
      "Co-directed 3 YouTube short films from script to final edit, and currently produce AI-driven commercial video assets using Google Flow for modern digital brands.",
    outcome:
      "600K+ combined organic YouTube views across 3 short films and high-converting AI commercial video assets.",
    metrics: ["600K+ Combined Views", "3 Short Films", "AI Commercial Video"],
    visualType: "media",
    isBonus: true,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Next.js Growth & AI-SEO Engineering",
    badge: "48-Hour Sprint",
    whoItsFor:
      "Businesses running Meta/Google ads or migrating to Next.js who want 100% accurate tracking and AI search visibility.",
    deliverables: [
      "Server-Side Google Tag Manager (GTM) & GA4 conversion setup.",
      "Dual Meta Pixel + Meta Conversions API (CAPI) with event_id deduplication.",
      "Google Search Console (GSC) verification, dynamic sitemap.ts, robots.ts, and llms.txt configuration.",
    ],
    inquiryOption: "Next.js Growth & Tracking Setup",
  },
  {
    number: "02",
    title: "Full-Stack & Headless CMS Web Development",
    badge: "95+ PageSpeed",
    whoItsFor:
      "Brands outgrowing slow, plugin-heavy WordPress sites or managing multiple web properties.",
    deliverables: [
      "Sub-second Next.js & React standalone frontends (95+ PageSpeed).",
      "PayloadCMS or Strapi headless backend (single-brand or multi-tenant multi-brand setup).",
      "E-commerce systems, custom dashboards, and resilient bKash / SSLCommerz payment gateway integrations.",
    ],
    inquiryOption: "Full-Stack or Headless CMS Website",
  },
  {
    number: "03",
    title: '"Vibe-Code" to Production & System Architecture Upgrade',
    badge: "Production Hardening",
    whoItsFor:
      "Founders who built an MVP using AI tools (Cursor, Lovable, Bolt, v0) and need it hardened for real users.",
    deliverables: [
      "Securing .env secrets, API rate-limiting, and Cloudflare CDN setup.",
      "PostgreSQL schema optimization, connection pooling, and Redis caching.",
      "Docker containerization with strict memory caps and zero-downtime cloud deployment.",
    ],
    inquiryOption: "Vibe-Code App to Production",
  },
  {
    number: "04",
    title: "Managed Cloud, DevOps & Telemetry Retainers",
    badge: "24/7 Reliability",
    whoItsFor:
      "Startups and agencies needing senior infrastructure management without hiring a full-time DevOps team.",
    deliverables: [
      "Linux VPS administration (AWS, DigitalOcean, Hostinger) & CI/CD pipelines (Jenkins, Git).",
      "Automated daily PostgreSQL backups streamed to AWS S3 / Cloudflare R2 / MinIO.",
      "24/7 Prometheus & Grafana monitoring with real-time Telegram/Discord crash alerts.",
    ],
    inquiryOption: "DevOps, Server & Cloud Maintenance",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "devops-cloud",
    icon: "cloud",
    title: "DevOps & Cloud Computing",
    skills: [
      "Linux Administration",
      "AWS",
      "DigitalOcean",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "CI/CD",
      "Git",
      "Nginx Reverse Proxy",
      "VPS Management",
      "S3 / MinIO / Cloudflare R2 Storage",
      "G Suite Administration",
    ],
  },
  {
    id: "system-backend",
    icon: "cpu",
    title: "System Architecture & Backend",
    skills: [
      "High-Concurrency System Design",
      "Caching (Redis)",
      "Rate Limiting",
      "CDNs",
      "Python",
      "Django",
      "NestJS",
      "Express",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "SQL",
      "IoT Ecosystems (MQTT & Message Brokers)",
      "Payment Webhooks (bKash, SSLCommerz)",
    ],
  },
  {
    id: "fullstack-web",
    icon: "globe",
    title: "Full-Stack Web Development",
    skills: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "PayloadCMS",
      "Strapi",
      "Headless Multi-Tenant Architecture",
      "E-Commerce & Inventory Management Systems",
      "Custom Dashboards",
    ],
  },
  {
    id: "growth-analytics",
    icon: "chart",
    title: "Digital Marketing & Web Analytics",
    skills: [
      "Server-Side GTM",
      "Meta Conversions API (CAPI) & Pixel",
      "Google Analytics 4 (GA4)",
      "Google Search Console (GSC)",
      "Technical SEO",
      "AI-SEO (llms.txt, sitemap.ts)",
      "Meta Ads",
      "Google Ads",
    ],
  },
  {
    id: "creative-media",
    icon: "film",
    title: "Creative & Media Production",
    skills: [
      "Screenwriting",
      "Video Editing",
      "Cinematography",
      "YouTube Management",
      "AI Commercial Video Production (Google Flow)",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "plastid",
    number: "01",
    projectName: "Plastid",
    title: "Plastid Group of companies multi tenant single CMS setup platform",
    category: "Full-Stack",
    categoryLabel: "Multi-Tenant Platform",
    role: "Full-Stack Developer",
    duration: "2024 – Present",
    description:
      "A complete web platform hosting multiple business websites for showcasing projects, services, company information, and client work.",
    whatItIs:
      "A complete business platform for an interior-design company and its sister brands powered by a centralized CMS/API setup.",
    techStack: ["Next.js", "React", "Docker", "Nginx", "CMS/API stack"],
    keyFeatures: [
      "Project showcase and dedicated service pages across multiple business brands",
      "Responsive interface optimized for fast loading and clean presentation",
      "Dockerized multi-service deployment behind an Nginx reverse proxy",
      "Centralized CMS/API support for streamlined multi-brand content operations",
    ],
    challenges:
      "Consolidating multiple independent brand websites onto a single CMS and server architecture without sacrificing frontend speed, isolation, or maintainability.",
    myContribution: [
      "Designed and developed the web interface and multi-tenant application structure",
      "Configured Docker containers, Nginx routing, and centralized CMS/API integration",
      "Structured reusable layouts for project portfolios, service pages, and company profiles",
    ],
    githubUrl: "https://github.com/hasanhabib16011998/plastid",
  },
  {
    id: "nirbhoy",
    number: "02",
    projectName: "Nirbhoy",
    title: "Nirbhoy — Safety & Support Platform",
    category: "Full Stack",
    categoryLabel: "Safety & Support Web App",
    role: "Full Stack Developer",
    duration: "2026",
    description:
      "A web application focused on women's safety and support services, providing useful information and an accessible user interface.",
    whatItIs:
      "A JavaScript-based web application with a focused safety and service-oriented user experience.",
    techStack: ["Django", "React", "Tailwind", "Redis", "Postgres"],
    keyFeatures: [
      "Responsive pages tailored for quick mobile and desktop access",
      "Interactive UI components for navigating safety and support resources",
      "Accessible, clear presentation of practical support content",
    ],
    challenges:
      "Ensuring rapid clarity and accessibility under urgent user scenarios while keeping the frontend lightweight across low-bandwidth devices.",
    myContribution: [
      "Developed the website interface and responsive page layouts",
      "Built reusable frontend components and interactive navigation flows",
      "Structured practical safety and support content for effortless readability",
    ],
    githubUrl: "https://github.com/hasanhabib16011998/nirbhoy",
  },
  {
    id: "ankur",
    number: "03",
    projectName: "Ankur",
    title: "Ankur — Custom Web Application",
    category: "Full-Stack",
    categoryLabel: "Custom Web Application",
    role: "Full-Stack Developer",
    duration: "2024",
    description:
      "A custom web application for Ankur, designed to present information or deliver a focused digital service.",
    whatItIs: "A custom web application built for the Ankur project.",
    techStack: ["Web Application Stack (See GitHub Repository)"],
    keyFeatures: [
      "Custom-tailored web interface structured around Ankur's core brand and workflow",
      "Responsive layout built for clean cross-device delivery",
      "Modular codebase ready for iterative feature expansion",
    ],
    challenges:
      "Translating project-specific requirements into a focused, maintainable web application architecture.",
    myContribution: [
      "Architected and implemented the core web application structure",
      "Built responsive views and integrated project-specific functionality",
    ],
    githubUrl: "https://github.com/hasanhabib16011998/Ankur",
  },
  {
    id: "django-pms",
    number: "04",
    projectName: "django_pms",
    title: "Project Management System",
    category: "Full-Stack",
    categoryLabel: "Collaborative SaaS",
    role: "Full-Stack Developer",
    duration: "2023 – 2024",
    description:
      "A Django-based project-management application with accounts, teams, projects, tasks, attachments, comments, and notifications.",
    whatItIs: "A collaborative project-management platform built with Django.",
    techStack: [
      "Django",
      "Python",
      "PostgreSQL/MySQL",
      "Redis",
      "Celery",
      "Docker",
      "HTML/CSS",
    ],
    keyFeatures: [
      "User authentication, role-aware accounts, and team workspaces",
      "End-to-end project and task tracking with file attachments and threaded comments",
      "Asynchronous notifications and background workflows powered by Celery and Redis",
      "Containerized Docker setup for consistent development and deployment",
    ],
    challenges:
      "Coordinating relational team permissions alongside non-blocking background notifications and file attachments without slowing down core task views.",
    myContribution: [
      "Built the Django backend data models, team permissions, and core task workflows",
      "Integrated Celery workers with Redis for asynchronous notifications and background jobs",
      "Created the interactive dashboard interface and Dockerized the full service stack",
    ],
    githubUrl: "https://github.com/hasanhabib16011998/django_pms",
  },
  {
    id: "nextjs-inventory-management",
    number: "05",
    projectName: "Next.js Inventory Management",
    title: "Inventory Management System",
    category: "Full-Stack",
    categoryLabel: "Inventory & Operations",
    role: "Full-Stack Developer",
    duration: "2024",
    description:
      "A Next.js inventory application for managing products, stock, suppliers, and inventory data through a modern web interface.",
    whatItIs: "A Next.js-based inventory management application.",
    techStack: [
      "Next.js",
      "React",
      "JavaScript",
      "Node.js",
      "REST APIs",
      "Database",
    ],
    keyFeatures: [
      "Product catalog and real-time stock level management workflows",
      "Supplier tracking and structured inventory records",
      "Modern dashboard views for quick operational oversight",
      "REST API integration for reliable CRUD data flows",
    ],
    challenges:
      "Keeping inventory state, stock adjustments, and supplier records synchronized cleanly across dashboard views and backend APIs.",
    myContribution: [
      "Developed the Next.js frontend interface and operational dashboard views",
      "Implemented application data flows connecting product, stock, and supplier endpoints",
      "Structured reusable UI tables and forms for fast inventory updates",
    ],
    githubUrl:
      "https://github.com/hasanhabib16011998/nextJS_inventory_management",
  },
  {
    id: "gsap-animation-project",
    number: "06",
    projectName: "GSAP Animation Project",
    title: "Interactive GSAP Website",
    category: "Frontend",
    categoryLabel: "Motion & Interaction Design",
    role: "Frontend Developer",
    duration: "2024",
    description:
      "A modern animated website demonstrating engaging transitions, scroll effects, and polished UI interactions.",
    whatItIs:
      "A React website demonstrating modern animation and interaction design.",
    techStack: ["React", "Vite", "JavaScript", "GSAP", "HTML", "CSS"],
    keyFeatures: [
      "Fluid GSAP timeline animations and choreographed section reveals",
      "Scroll-triggered motion effects synchronized to user viewport progress",
      "Smooth page transitions and micro-interactions with responsive presentation",
    ],
    challenges:
      "Maintaining 60fps animation smoothness across desktop and mobile viewports while properly cleaning up GSAP timelines inside React's component lifecycle.",
    myContribution: [
      "Implemented the responsive layout and component structure in React + Vite",
      "Engineered GSAP timelines, scroll effects, and interactive transition behaviors",
      "Tuned motion timing and easing curves for a polished user experience",
    ],
    githubUrl: "https://github.com/hasanhabib16011998/gsap_animation_project",
  },
  {
    id: "django-react-ecommerce",
    number: "07",
    projectName: "Django + React Ecommerce",
    title: "Full-Stack Ecommerce Platform",
    category: "Full-Stack",
    categoryLabel: "E-Commerce",
    role: "Full-Stack Developer",
    duration: "2023 – 2024",
    description:
      "A Django and React ecommerce application with separate backend and frontend for product and store functionality.",
    whatItIs:
      "A full-stack ecommerce platform using Django REST Framework and React.",
    techStack: [
      "Django",
      "Django REST Framework",
      "React",
      "JavaScript",
      "PostgreSQL/MySQL",
    ],
    keyFeatures: [
      "Decoupled Django REST Framework backend APIs with relational product data",
      "Separate React frontend application for browsing products and store workflows",
      "Structured product presentation, cart flows, and order-ready architecture",
    ],
    challenges:
      "Designing clean API contracts and state management between a decoupled Django REST backend and a responsive React storefront.",
    myContribution: [
      "Developed backend REST APIs, serializers, and database models in Django",
      "Built the React storefront interface and reusable product components",
      "Connected frontend and backend applications with end-to-end store workflows",
    ],
    githubUrl: "https://github.com/hasanhabib16011998/django-react-ecommerce",
  },
  {
    id: "smart-poultry-iot",
    number: "08",
    projectName: "Smart Poultry IoT",
    title: "Smart Poultry Farm Monitoring System",
    category: "IoT & Systems",
    categoryLabel: "IoT & Embedded Systems",
    role: "IoT Developer",
    duration: "2023",
    description:
      "An end-to-end IoT solution that monitors temperature, humidity, and ammonia levels and controls poultry-farm equipment through an ESP32 and Django dashboard.",
    whatItIs:
      "A smart-farm system combining sensors, hardware, MQTT messaging, and a Django dashboard.",
    techStack: [
      "Django",
      "Python",
      "ESP32",
      "Arduino C++",
      "MQTT",
      "HiveMQ",
      "HTML/CSS",
    ],
    keyFeatures: [
      "Real-time monitoring of temperature, humidity, and ammonia gas levels",
      "Configurable threshold controls for automated farm equipment actuation",
      "Low-latency bidirectional MQTT communication via HiveMQ broker",
      "Django web dashboard with persistent telemetry storage and remote device controls",
    ],
    challenges:
      "Maintaining reliable bidirectional telemetry and fail-safe threshold actuation between physical ESP32 hardware sensors and the Django web dashboard over MQTT.",
    myContribution: [
      "Programmed ESP32 firmware in Arduino C++ to read environmental sensors and control relays",
      "Integrated MQTT messaging via HiveMQ for real-time telemetry and remote commands",
      "Built the Django backend, telemetry database storage, and web control dashboard",
    ],
    githubUrl: "https://github.com/hasanhabib16011998/smart_poultry_IoT",
  },
];

export const CONTACT_OPTIONS = [
  "Next.js Growth & Tracking Setup",
  "Full-Stack or Headless CMS Website",
  "Vibe-Code App to Production",
  "DevOps, Server & Cloud Maintenance",
  "General Inquiry",
] as const;
