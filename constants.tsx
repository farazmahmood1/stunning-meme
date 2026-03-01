
import React from 'react';
import { Experience, SkillCategory, Review, Project } from './types';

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
    role: "Product Manager",
    company: "Forrof",
    location: "New York, US (Remote)",
    period: "Nov 2025 – Present",
    description: [
      "Leading product strategy, roadmap planning, and cross-functional team management for AI-powered SaaS products and enterprise web applications.",
      "Defined and executed product roadmaps aligned with business goals and market trends, resulting in a 30% faster feature delivery cycle.",
      "Implemented Agile/Scrum methodologies for sprint planning and backlog grooming, improving team velocity by 25%.",
      "Oversaw product analytics, KPI tracking, and A/B testing to drive data-informed decisions and continuous optimization."
    ]
  },
  {
    role: "AI Developer",
    company: "Bydrec, Inc.",
    location: "United States (Remote)",
    period: "Oct 2023 – Aug 2025",
    description: [
      "Designed and deployed AI-driven web applications and intelligent automation solutions for U.S.-based clients across healthcare, fintech, and enterprise SaaS.",
      "Implemented RAG pipelines, LLM integrations, and NLP systems for enterprise document processing and knowledge management.",
      "Architected RESTful APIs and microservices handling 15K+ concurrent requests with 99.9% uptime.",
      "Built AI-enhanced features including intelligent search, recommendation engines, and predictive analytics dashboards using Python, TensorFlow, and LangChain."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "Qubrid AI",
    location: "United States (Remote)",
    period: "Sep 2023 – Sep 2025",
    description: [
      "Developed full-stack AI-powered web applications on Qubrid's open AI infrastructure, supporting inference, fine-tuning, and RAG pipelines for enterprise clients.",
      "Built scalable applications using React.js, Next.js, Node.js, Python, and PostgreSQL for AI/ML platform interfaces.",
      "Optimized application performance resulting in 60% faster page loads and improved user retention across the platform.",
      "Collaborated with AI/ML engineers to build front-end interfaces for OCR, RAG, and custom agent deployment tools."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "Techfy",
    location: "Lahore, Pakistan (Remote)",
    period: "Aug 2023 – Nov 2025",
    description: [
      "Architected and developed 15+ scalable web applications across event management, hospitality, e-commerce, and SaaS sectors.",
      "Improved user engagement by 50% and reduced page load times by 40% through performance optimization and modern architecture.",
      "Designed RESTful APIs and microservices architecture handling 10K+ concurrent requests with integrated payment gateways and CRM systems.",
      "Implemented CI/CD pipelines, automated testing, and Docker containerization for streamlined production deployments."
    ]
  },
  {
    role: "React Developer",
    company: "Alphanite Softs",
    location: "Lahore, Pakistan (On-site)",
    period: "Jun 2022 – Aug 2023",
    description: [
      "Built 10+ web applications from scratch with 500+ concurrent users in production, focusing on performance, scalability, and clean architecture.",
      "Developed robust backend services using Express.js, handling high-traffic loads with optimized database queries.",
      "Streamlined frontend performance by implementing code splitting, memoization, and efficient state management patterns.",
      "Mentored junior developers and conducted code reviews to maintain high code quality standards across the team."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "Next Gen Calls",
    category: "AI & SaaS",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
    description: "AI-powered calling system with real-time voice communication, Whisper AI integration, and subscription-based credit management.",
    client: "Techfy",
    year: "2024",
    duration: "4 Months",
    tools: ["React Js", "Next Js", "Node.js", "WebSockets", "Whisper AI", "Stripe", "Firebase", "Tailwind CSS"],
    results: [
      "Built real-time AI calling through phone numbers with Whisper integration",
      "Implemented subscription-based credit system with Stripe payments",
      "Developed multi-role admin and user dashboards with granular permissions",
      "Achieved sub-200ms latency for real-time voice communication"
    ],
    overview: "Next Gen Calls is an AI-powered calling platform that enables businesses to make real-time calls through phone numbers using Whisper AI for transcription and voice processing. I architected the entire full stack application, from the React/Next.js frontend with real-time WebSocket connections to the Node.js backend handling call routing, AI processing, and Stripe subscription management. The platform supports multiple admin roles, user dashboards, and a credit-based billing system.",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "02",
    title: "Accra Luxury Hotels",
    category: "Hospitality & Web",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200",
    description: "Complete hotel management system with advanced state management, third-party integrations, and a seamless booking experience.",
    client: "Accra Hotels",
    year: "2024",
    duration: "3 Months",
    tools: ["React Js", "Atom.js", "Node.js", "REST APIs", "Tailwind CSS", "Firebase"],
    results: [
      "Built a complete hotel management platform from the ground up",
      "Implemented efficient state management using Atom.js for complex data flows",
      "Integrated multiple third-party services for payments and notifications",
      "Delivered a responsive, mobile-first UI with seamless booking flow"
    ],
    overview: "Accra Luxury Hotels required a comprehensive hotel management system to handle room bookings, guest management, and operational workflows. I developed the entire platform using React with Atom.js for state management, enabling clean and predictable data flow across complex UI components. The system includes real-time availability tracking, multi-step booking, and third-party payment integration, all wrapped in a polished, luxury-brand UI.",
    gallery: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "03",
    title: "PlanceSpace",
    category: "Event Management",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200",
    description: "Event management platform with Google Authentication, Stripe payments, and real-time booking system for online events.",
    client: "PlanceSpace",
    year: "2024",
    duration: "3 Months",
    tools: ["React Js", "Next Js", "Google Auth", "Stripe", "Firebase", "Tailwind CSS", "Node.js"],
    results: [
      "Implemented secure Google Authentication for seamless user onboarding",
      "Built end-to-end Stripe integration for event bookings and transactions",
      "Developed real-time event scheduling and availability management",
      "Created intuitive event discovery and booking flow for end users"
    ],
    overview: "PlanceSpace is a full-featured event management platform that allows users to discover, book, and manage events online. I built the system with Google Authentication for secure sign-in, integrated Stripe for payment processing, and developed a web integration layer connecting the frontend with real-time backend services. The platform handles event creation, ticket management, online transactions, and attendee tracking, all in a clean, modern interface.",
    gallery: [
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "04",
    title: "Vera Legal",
    category: "Legal Tech",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200",
    description: "Legal consultation platform with admin and user dashboards, real-time chatbot via WebSockets, and Stripe payment integration.",
    client: "Vera Legal",
    year: "2024",
    duration: "4 Months",
    tools: ["React Js", "Node.js", "WebSockets", "Stripe", "Redux", "Tailwind CSS", "REST APIs"],
    results: [
      "Built dual-dashboard system for admins and users with role-based access",
      "Integrated Stripe for secure legal consultation payments",
      "Developed real-time chatbot using WebSocket connections",
      "Streamlined legal query management with automated routing and notifications"
    ],
    overview: "Vera Legal is a legal technology platform connecting users with legal professionals for real-time consultations. I developed both the admin dashboard and user-facing portal, implementing role-based access control, Stripe payment integration for consultation fees, and a real-time chatbot powered by WebSockets. The system enables users to submit legal queries, receive automated responses, and escalate to human lawyers, all within a secure, intuitive interface.",
    gallery: [
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "05",
    title: "T5 Unit",
    category: "Creative & Animation",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85e135?auto=format&fit=crop&q=80&w=1200",
    description: "Visually stunning website with 3D animations, custom loaders, and sleek UI built entirely from scratch.",
    client: "T5 Unit",
    year: "2023",
    duration: "2 Months",
    tools: ["React Js", "Framer Motion", "Three.js", "SCSS", "Custom Animations", "Vite"],
    results: [
      "Developed immersive 3D animations and interactive visual effects",
      "Built custom loading animations that enhanced perceived performance",
      "Created a pixel-perfect, responsive UI from scratch without templates",
      "Achieved smooth 60fps animations across all devices and browsers"
    ],
    overview: "T5 Unit demanded a visually stunning, animation-heavy website that would stand out in its industry. I built the entire UI from scratch with no templates or shortcuts, using custom 3D animations, interactive transitions, and a bespoke loading experience. With Framer Motion and custom CSS/SCSS animations, I crafted a site that feels alive while maintaining excellent performance and responsiveness across all screen sizes.",
    gallery: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "06",
    title: "Zentix MLM",
    category: "Business & SaaS",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200",
    description: "Multi-level marketing platform with role-based admin controls, permission management, and time-conditional content display.",
    client: "Zentix",
    year: "2023",
    duration: "3 Months",
    tools: ["React Js", "Node.js", "Redux", "Firebase", "Tailwind CSS", "REST APIs"],
    results: [
      "Built multi-admin control system with granular role-based permissions",
      "Implemented time and date conditions for dynamic content visibility",
      "Developed hierarchical user management across multiple admin levels",
      "Created real-time analytics dashboard for network performance tracking"
    ],
    overview: "Zentix is a multi-level marketing platform requiring complex role-based access control and conditional content management. I built a system where multiple admins can set permissions and control what information users see based on their role, time, and date conditions. The platform handles hierarchical user networks, commission tracking, and real-time updates, all built with React and Node.js for a responsive, scalable experience.",
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=1200"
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
  }
];
