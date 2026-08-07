
import React from 'react';
import { Experience, Domain, SkillCategory, Review } from './types';

export { PROJECTS, VISIBLE_PROJECTS, PROJECT_CATEGORIES } from './data/projects';

export const REVIEWS: Review[] = [
  {
    name: "Ahmed Raza",
    role: "CTO, Techfy",
    content: "Faraz is an exceptional full stack developer. He single-handedly built our AI calling platform with real-time WebSocket integration and Stripe payments. His code quality and problem-solving ability are outstanding.",
    platform: "LinkedIn",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Product Manager, PlanceSpace",
    content: "Faraz delivered our event management platform ahead of schedule. The Google Auth integration, Stripe payments, and real-time booking system he built are rock-solid. He truly understands modern web architecture.",
    platform: "Upwork",
    rating: 5
  },
  {
    name: "Sarah Williams",
    role: "Founder, Vera Legal",
    content: "Working with Faraz was a game-changer for our legal tech platform. He integrated a real-time chatbot using WebSockets and built both admin and user dashboards that our clients love. Highly skilled React developer.",
    platform: "Upwork",
    rating: 5
  },
  {
    name: "Daniel Foster",
    role: "CEO, Accra Luxury Hotels",
    content: "Faraz built our complete hotel management system from scratch. His expertise in state management, third-party integrations, and creating intuitive user interfaces made the project a huge success.",
    platform: "Direct",
    rating: 5
  },
  {
    name: "Usman Khalid",
    role: "Lead Developer, Alphanite Softs",
    content: "Faraz grew from a skilled React developer to managing our entire frontend team. He trained 5 engineers, optimized application performance, and consistently delivered production-ready code. A true team leader.",
    platform: "LinkedIn",
    rating: 5
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Head of Product",
    company: "Forrof",
    location: "Remote",
    period: "Aug 2025 – Present",
    description: [
      "Lead product strategy and roadmap for an AI-powered SaaS platform serving early-stage startups and growth-stage companies globally.",
      "Direct cross-functional squads across product, engineering, and design to ship features on schedule.",
      "Translate user research and market signals into prioritized product requirements.",
      "Drive the end-to-end lifecycle of AI features from ideation through launch and iteration using React, Next.js, TypeScript, and Python-based backend services."
    ]
  },
  {
    role: "AI Developer",
    company: "Qubrid",
    location: "United States (Remote)",
    period: "Sep 2024 – Jul 2025",
    description: [
      "Designed and developed full-stack AI-powered web applications on an open infrastructure platform supporting enterprise-grade model inference, fine-tuning pipelines, and RAG deployments.",
      "Built LangChain-orchestrated AI agents and integrated OpenAI, LlamaIndex, and AWS Bedrock APIs into production SaaS workflows.",
      "Delivered scalable solutions for healthcare, fintech, and legal-tech clients."
    ]
  },
  {
    role: "Senior Software Engineer",
    company: "T-Systems",
    location: "Remote",
    period: "Apr 2023 – Nov 2024",
    description: [
      "Led full-stack development of enterprise-grade web and IoT-connected applications serving Fortune 500 clients.",
      "Architected scalable React.js frontends with Node.js/Express backends and MongoDB/PostgreSQL databases.",
      "Built real-time data pipelines and dashboards for IoT device monitoring.",
      "Reduced API response times by 40% through optimized query design and caching strategies.",
      "Mentored junior engineers, conducted code reviews, and drove adoption of engineering best practices."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "Bydrec",
    location: "United States (Remote)",
    period: "May 2022 – Apr 2023",
    description: [
      "Architected and shipped AI-driven web applications and intelligent automation solutions for U.S.-based clients across healthcare, fintech, and enterprise SaaS.",
      "Built full-stack platforms using React, Next.js, TypeScript, Python (Django/FastAPI), and PostgreSQL.",
      "Integrated third-party APIs, Stripe payment systems, and real-time data pipelines.",
      "Implemented Docker-based deployments with CI/CD automation on AWS."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "3D Systems",
    location: "United States (Remote)",
    period: "Jan 2022 – Apr 2022",
    description: [
      "Built and maintained high-performance web applications for financial analytics and trading platforms.",
      "Developed React-based dashboards for real-time market data visualization with WebSocket integrations.",
      "Implemented Python-based data processing microservices and RESTful APIs in collaboration with quantitative analysts.",
      "Improved data pipeline throughput by 60% through optimized database queries and Redis caching."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "Techfy",
    location: "Lahore, Pakistan",
    period: "May 2020 – Jan 2022",
    description: [
      "Designed and delivered full-stack web applications for e-commerce, healthcare, and enterprise clients.",
      "Built and maintained multi-tenant SaaS platforms using React, Node.js, Django, and FastAPI with PostgreSQL and MongoDB backends.",
      "Integrated RESTful and GraphQL APIs, third-party payment gateways, and real-time WebSocket features.",
      "Shipped 10+ production-grade features on tight deadlines with cross-functional teams."
    ]
  }
];

export const DOMAINS: Domain[] = [
  {
    name: "AI-Powered SaaS",
    tagline: "Agentic products from ideation to launch",
    period: "2024 — Present",
    companies: "Forrof · Qubrid",
    description: [
      "Lead product strategy and roadmap for an AI-powered SaaS platform serving early-stage startups and growth-stage companies globally.",
      "Drive the end-to-end lifecycle of AI features from ideation through launch and iteration.",
      "Ship production LLM features including LangChain agents, RAG pipelines, and model fine-tuning workflows.",
      "Translate user research and market signals into prioritized product requirements."
    ]
  },
  {
    name: "Healthcare",
    tagline: "Patient platforms and clinical automation",
    period: "2020 — 2025",
    companies: "Techfy · Bydrec · Qubrid",
    description: [
      "Shipped AI-driven web applications and intelligent automation for U.S. healthcare clients using React, Next.js, TypeScript, and Python (Django/FastAPI).",
      "Delivered RAG deployments and enterprise model inference workflows for healthcare clients on open AI infrastructure.",
      "Built multi-tenant SaaS platforms with PostgreSQL and MongoDB backends serving healthcare providers."
    ]
  },
  {
    name: "Fintech",
    tagline: "Trading platforms, analytics, and payments",
    period: "2022 — 2025",
    companies: "3D Systems · Bydrec · Qubrid",
    description: [
      "Built high-performance web applications for financial analytics and trading platforms.",
      "Developed React dashboards for real-time market data visualization over WebSocket connections.",
      "Improved data pipeline throughput by 60% through optimized database queries and Redis caching.",
      "Integrated Stripe payment systems and third-party financial APIs into production products."
    ]
  },
  {
    name: "Legal-Tech",
    tagline: "Document intelligence and LLM agents",
    period: "2024 — 2025",
    companies: "Qubrid",
    description: [
      "Delivered scalable AI solutions for legal-tech clients on enterprise-grade inference and fine-tuning infrastructure.",
      "Built LangChain-orchestrated agents and RAG pipelines for document-heavy legal workflows.",
      "Integrated OpenAI, LlamaIndex, and AWS Bedrock APIs into production SaaS workflows."
    ]
  },
  {
    name: "Enterprise & IoT",
    tagline: "Fortune 500 systems and connected devices",
    period: "2023 — 2024",
    companies: "T-Systems",
    description: [
      "Led full-stack development of enterprise-grade web and IoT-connected applications serving Fortune 500 clients.",
      "Architected scalable React.js frontends with Node.js/Express backends over MongoDB and PostgreSQL.",
      "Built real-time data pipelines and dashboards for IoT device monitoring.",
      "Reduced API response times by 40% through optimized query design and caching strategies."
    ]
  },
  {
    name: "E-Commerce",
    tagline: "Storefronts, payments, and multi-tenant retail",
    period: "2020 — 2022",
    companies: "Techfy",
    description: [
      "Designed and delivered full-stack e-commerce applications with React, Node.js, Django, and FastAPI.",
      "Integrated RESTful and GraphQL APIs alongside third-party payment gateways.",
      "Shipped 10+ production-grade features on tight deadlines with cross-functional teams."
    ]
  }
];

export const SERVICES = [
  {
    id: "01",
    title: "AI-Powered Development",
    description: "Building intelligent applications with RAG pipelines, LLM integrations, NLP systems, and recommendation engines. From OpenAI API to LangChain, I deliver production-ready AI solutions that drive real business outcomes.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3v1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2V8a3 3 0 0 1 3-3V6a4 4 0 0 1 4-4z" /><circle cx="9" cy="13" r="1" /><circle cx="15" cy="13" r="1" />
      </svg>
    )
  },
  {
    id: "02",
    title: "Full Stack Development",
    description: "End-to-end web applications with React.js, Next.js, Node.js, and PostgreSQL. 50+ production-grade projects across healthcare, fintech, e-commerce, and enterprise SaaS with scalable architecture that handles 15K+ concurrent requests.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    )
  },
  {
    id: "03",
    title: "SaaS & MVP Development",
    description: "Rapid prototyping to production-ready SaaS platforms with scalable architecture, CI/CD pipelines, Docker containerization, and cloud deployment on AWS, Azure, and Google Cloud. Built for startups that need to ship fast.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    )
  },
  {
    id: "04",
    title: "Social Media Marketing",
    description: "Content strategy, campaign management, and community growth across Instagram, LinkedIn, TikTok, and X. Paid social, creative production, and analytics reporting that turns audience into pipeline.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </svg>
    )
  },
  {
    id: "05",
    title: "Product Management",
    description: "I own the full product lifecycle, from discovery and roadmap planning to launch and growth. Agile/Scrum, sprint planning, A/B testing, and data-driven decision making for AI-powered products.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    )
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "SCSS", "Vite"]
  },
  {
    title: "UI Frameworks & Libraries",
    items: ["Tailwind CSS", "shadcn/ui", "Material UI", "Ant Design", "Framer Motion", "Three.js", "Bootstrap", "Axios"]
  },
  {
    title: "Backend & Databases",
    items: ["Node.js", "Express.js", "Python", "PostgreSQL", "MongoDB", "MySQL", "Prisma", "REST APIs", "GraphQL"]
  },
  {
    title: "AI & Machine Learning",
    items: ["OpenAI API", "LangChain", "TensorFlow", "RAG Pipelines", "NLP", "LLM Integrations", "Whisper AI", "Predictive Analytics"]
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Azure", "Google Cloud", "Docker", "CI/CD", "Git", "GitHub", "Vercel"]
  },
  {
    title: "Product & Workflow",
    items: ["Jira", "Confluence", "Figma", "Notion", "Agile/Scrum", "A/B Testing", "Google Analytics", "Slack"]
  },
  {
    title: "Marketing & Growth",
    items: ["Social Media Strategy", "Meta Ads", "LinkedIn Marketing", "Content Planning", "SEO", "Email Campaigns", "Copywriting", "Campaign Analytics"]
  }
];
