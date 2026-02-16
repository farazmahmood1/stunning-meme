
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
    role: "Full Stack Developer",
    company: "Techfy",
    location: "Remote",
    period: "Aug 2023 – Present",
    description: [
      "Architected and developed a full-featured event management platform with real-time web integrations and Stripe payment processing.",
      "Built an AI-powered calling system (Next Gen Calls) with Whisper integration, subscription management, and multi-role admin dashboards.",
      "Led scrum meetings, conducted code audits, and stayed current with emerging technologies to deliver cutting-edge solutions.",
      "Coordinated directly with international clients, translating business requirements into scalable, production-ready applications."
    ]
  },
  {
    role: "React Js Developer",
    company: "Alphanite Softs",
    location: "Lahore (Hybrid)",
    period: "May 2022 – Jul 2023",
    description: [
      "Developed multiple web applications from scratch, serving 100+ active users with responsive, performant interfaces.",
      "Managed and mentored a team of 5 software engineers, conducting code reviews and establishing development best practices.",
      "Collaborated with cross-functional teams including designers and backend engineers to build user-friendly applications.",
      "Optimized frontend performance, integrated RESTful APIs, and enforced coding standards across the development team."
    ]
  },
  {
    role: "Frontend Developer Intern",
    company: "US Softs",
    location: "Lahore (On Site)",
    period: "Nov 2021 – May 2022",
    description: [
      "Gained hands-on experience in frontend development, building proficiency in HTML, CSS, JavaScript, and modern frameworks.",
      "Crafted responsive and engaging web interfaces focused on delivering optimal user experiences across all devices.",
      "Collaborated within a dynamic development team, participating in agile workflows and iterative development cycles.",
      "Enhanced skills in modern web technologies, component-based architecture, and frontend performance optimization."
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
    overview: "Next Gen Calls is an AI-powered calling platform that enables businesses to make real-time calls through phone numbers using Whisper AI for transcription and voice processing. I architected the entire full stack application — from the React/Next.js frontend with real-time WebSocket connections to the Node.js backend handling call routing, AI processing, and Stripe subscription management. The platform supports multiple admin roles, user dashboards, and a credit-based billing system.",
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
    overview: "Accra Luxury Hotels required a comprehensive hotel management system to handle room bookings, guest management, and operational workflows. I developed the entire platform using React with Atom.js for state management, enabling clean and predictable data flow across complex UI components. The system includes real-time availability tracking, multi-step booking, and third-party payment integration — all wrapped in a polished, luxury-brand UI.",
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
    overview: "PlanceSpace is a full-featured event management platform that allows users to discover, book, and manage events online. I built the system with Google Authentication for secure sign-in, integrated Stripe for payment processing, and developed a web integration layer connecting the frontend with real-time backend services. The platform handles event creation, ticket management, online transactions, and attendee tracking — all in a clean, modern interface.",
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
    overview: "Vera Legal is a legal technology platform connecting users with legal professionals for real-time consultations. I developed both the admin dashboard and user-facing portal, implementing role-based access control, Stripe payment integration for consultation fees, and a real-time chatbot powered by WebSockets. The system enables users to submit legal queries, receive automated responses, and escalate to human lawyers — all within a secure, intuitive interface.",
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
    overview: "T5 Unit demanded a visually stunning, animation-heavy website that would stand out in its industry. I built the entire UI from scratch — no templates, no shortcuts — with custom 3D animations, interactive transitions, and a bespoke loading experience. Using Framer Motion and custom CSS/SCSS animations, I crafted a site that feels alive while maintaining excellent performance and responsiveness across all screen sizes.",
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
    overview: "Zentix is a multi-level marketing platform requiring complex role-based access control and conditional content management. I built a system where multiple admins can set permissions and control what information users see based on their role, time, and date conditions. The platform handles hierarchical user networks, commission tracking, and real-time updates — all built with React and Node.js for a responsive, scalable experience.",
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
    title: "Full Stack Development",
    description: "Building end-to-end web applications with React, Next.js, and Node.js. From database design to pixel-perfect frontends — delivering scalable, production-ready solutions.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    )
  },
  {
    id: "02",
    title: "Frontend Engineering",
    description: "Crafting responsive, performant user interfaces with React, TypeScript, and modern UI libraries. Pixel-perfect designs with smooth animations and optimal user experience.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    )
  },
  {
    id: "03",
    title: "API & Backend Development",
    description: "Designing robust RESTful APIs and backend architectures with Node.js and Firebase. Implementing authentication, payment gateways, and real-time data systems.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    )
  },
  {
    id: "04",
    title: "Real-Time Applications",
    description: "Building live, interactive features using WebSockets, Firebase, and real-time data streams. From chat systems to live dashboards — instant, responsive experiences.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    )
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "SCSS", "JavaScript", "TypeScript", "React Js", "Next Js", "Vite"]
  },
  {
    title: "UI Frameworks & Libraries",
    items: ["Tailwind CSS", "Bootstrap", "Ant Design", "Material UI", "shadcn/ui", "Framer Motion", "Axios", "React Router"]
  },
  {
    title: "Backend & Databases",
    items: ["Node.js", "Firebase", "Redux", "WebSockets", "REST APIs", "Postman", "Swagger", "Stripe"]
  },
  {
    title: "DevOps & Workflow",
    items: ["Git", "GitHub", "Netlify", "Vercel", "AWS (EC2)", "Slack", "ClickUp", "Teams"]
  }
];
