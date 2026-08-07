import { Project } from '../types';

// Case-study media lives on the Forrof asset host. Override with VITE_SERVER if it moves.
const MEDIA = import.meta.env.VITE_SERVER || 'https://dev.gemseeroo.com';

export const PROJECTS: Project[] = [
  {
    hidden: true,
    id: "signal-sigma",
    number: "01",
    title: "Signal Sigma",
    category: "AI Platforms",
    description: "Quantitative investment research platform with live trading strategies, dark-pool data, and a no-code strategy builder.",
    image: `${MEDIA}/sigma/sigma%20(1).png`,
    date: "Mar 2025",
    location: "Global",
    tags: ["FINTECH", "QUANT TRADING", "AI/ML", "INVESTMENT RESEARCH"],
    overview:
      "Signal Sigma is an investment research and portfolio management platform offering automated trading strategies and a no-code custom strategy builder for retail investors. The platform combines multi-factor signal generation, machine-learning-assisted analytics, and institutional-grade data — including dark-pool flow and gamma-exposure metrics — alongside pre-built live strategies (Millennium Alpha, Enterprise, Sigma Portfolio, Vision) and live trade alerts.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "14 hours",
        tasks: ["Data Workflow Research", "Business Intelligence Analysis", "AI Systems Research"]
      },
      {
        phase: "Strategy",
        hours: "22 hours",
        tasks: ["Analytics Architecture", "AI Workflow Planning", "Data Visualization Systems"]
      },
      {
        phase: "Solution",
        hours: "80 hours",
        tasks: ["Frontend Development", "Backend Data Processing", "LLM & AI Integration", "Testing & Deployment"]
      }
    ],
    concepts: [
      `${MEDIA}/sigma/sigma%20(2).png`,
      `${MEDIA}/sigma/sigma%20(3).png`,
      `${MEDIA}/sigma/sigma%20(4).png`,
      `${MEDIA}/sigma/sigma%20(5).png`,
      `${MEDIA}/sigma/sigma%20(6).png`,
      `${MEDIA}/sigma/sigma%20(7).png`,
      `${MEDIA}/sigma/sigma%20(8).png`,
      `${MEDIA}/sigma/sigma%20(9).png`,
      `${MEDIA}/sigma/sigma%20(10).png`
    ],
    challenge:
      "The challenge was building institutional-grade quantitative research tools that retail investors can operate without writing code — keeping live data, backtesting, and multi-factor signal generation accurate and fast enough to support real trading decisions, while exposing complex strategy logic through a clean no-code interface.",
    impact:
      "Signal Sigma gives independent investors access to multi-factor strategies, custom backtesting, and live trade alerts that previously required a Bloomberg terminal or quant desk — democratising sophisticated investment workflows through a single subscription product.",
    gallery: [`${MEDIA}/sigma/sigma%20(15).png`],
    responsive: [
      `${MEDIA}/sigma/sigma%20(11).png`,
      `${MEDIA}/sigma/sigma%20(12).png`,
      `${MEDIA}/sigma/sigma%20(13).png`,
      `${MEDIA}/sigma/sigma%20(14).png`
    ],
    techStack: [
      "React", "Next.js", "Python", "Node.js", "Quantitative Models",
      "Machine Learning", "Backtesting Engine", "PostgreSQL", "AWS", "Tailwind CSS", "Figma"
    ],
    liveUrl: "https://www.signal-sigma.com/"
  },
  {
    hidden: true,
    id: "quidget-ai",
    number: "02",
    title: "Quidget AI",
    category: "AI Platforms",
    description: "No-code RAG chatbot platform trained on your own docs, automating around 80% of support questions across 45+ languages.",
    image: `${MEDIA}/quidget/quidet%20(1).jpeg`,
    date: "Feb 2025",
    location: "Global",
    tags: ["AI CHATBOT", "CUSTOMER SUPPORT", "RAG", "CONVERSATIONAL AI"],
    overview:
      "Quidget AI is a no-code AI chatbot platform that helps businesses deploy customer-support agents trained on their own website, FAQs, and uploaded documents. Powered by Large Language Models and a retrieval pipeline, Quidget answers around 80% of common questions instantly and refuses to answer outside its training scope to prevent hallucinations. The platform supports 45+ languages out of the box, includes voice and email AI, and integrates with Zendesk, Freshdesk, Slack, WhatsApp, Calendly, Gmail, and WordPress.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "10 hours",
        tasks: ["AI Product Research", "Support Workflow Analysis", "Knowledge Architecture Research"]
      },
      {
        phase: "Strategy",
        hours: "18 hours",
        tasks: ["Conversation Flow Design", "LLM Infrastructure Planning", "AI Agent Workflow Mapping"]
      },
      {
        phase: "Solution",
        hours: "68 hours",
        tasks: ["AI Agent Development", "RAG Pipeline Integration", "Backend Infrastructure", "Testing & Optimization"]
      }
    ],
    concepts: [
      `${MEDIA}/quidget/quidet%20(2).jpeg`,
      `${MEDIA}/quidget/quidet%20(3).jpeg`,
      `${MEDIA}/quidget/quidet%20(4).jpeg`,
      `${MEDIA}/quidget/quidet%20(1).png`,
      `${MEDIA}/quidget/quidet%20(2).png`,
      `${MEDIA}/quidget/quidet%20(3).png`,
      `${MEDIA}/quidget/quidet%20(4).png`,
      `${MEDIA}/quidget/quidet%20(5).png`,
      `${MEDIA}/quidget/quidet%20(6).png`
    ],
    challenge:
      "The core challenge was building a chatbot that delivers accurate, context-aware answers from each customer's own knowledge base while refusing to hallucinate outside its training scope — and keeping configuration simple enough for non-technical support teams to launch in minutes. Achieving consistent quality across 45+ languages and multiple integration surfaces (web, voice, email, messaging) added significant complexity.",
    impact:
      "Quidget AI helps support teams automate roughly 80% of repetitive questions, hand off complex cases to humans with full chat context, and serve customers 24/7 across web, voice, email, and messaging channels — improving response time and reducing manual ticket load without sacrificing trust.",
    gallery: [`${MEDIA}/quidget/quidet%20(14).png`],
    responsive: [
      `${MEDIA}/quidget/quidet%20(7).png`,
      `${MEDIA}/quidget/quidet%20(8).png`,
      `${MEDIA}/quidget/quidet%20(9).png`,
      `${MEDIA}/quidget/quidet%20(10).png`,
      `${MEDIA}/quidget/quidet%20(11).png`,
      `${MEDIA}/quidget/quidet%20(12).png`,
      `${MEDIA}/quidget/quidet%20(13).png`
    ],
    techStack: [
      "React", "TypeScript", "Node.js", "OpenAI API", "RAG Pipeline",
      "Vector Database", "MongoDB", "Tailwind CSS", "Figma"
    ],
    liveUrl: "https://quidget.ai/"
  },
  {
    hidden: true,
    id: "saleshero",
    number: "03",
    title: "SalesHero",
    category: "AI Platforms",
    description: "AI LinkedIn outreach that drafts hyper-personalised messages from each prospect's real profile and recent posts.",
    image: `${MEDIA}/saleshero/saleshero%20(1).png`,
    date: "Jan 2025",
    location: "Global",
    tags: ["AI SALES", "LINKEDIN OUTREACH", "LLM PERSONALISATION", "CHROME EXTENSION"],
    overview:
      "SalesHero is an AI-powered LinkedIn outreach automation platform that finds prospects, drafts hyper-personalised messages from each prospect's actual profile and recent posts, and runs drip campaigns through a Chrome extension. The platform combines LLM-driven message generation, prospect discovery and ranking, and a lightweight LinkedIn-integrated CRM to help B2B sales teams scale outreach without falling back on templates. Backed by Tenity, NUS GenAI Accelerate, and Google for Startups AI Academy APAC.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "12 hours",
        tasks: ["Sales Workflow Research", "AI Automation Analysis", "Competitor Benchmarking"]
      },
      {
        phase: "Strategy",
        hours: "20 hours",
        tasks: ["Agentic Workflow Architecture", "Conversation Flow Design", "Dashboard Wireframing"]
      },
      {
        phase: "Solution",
        hours: "72 hours",
        tasks: ["LLM Integration", "Frontend Development", "CRM & API Integrations", "AI Workflow Optimization"]
      }
    ],
    concepts: [
      `${MEDIA}/saleshero/saleshero%20(2).png`,
      `${MEDIA}/saleshero/saleshero%20(3).png`,
      `${MEDIA}/saleshero/saleshero%20(4).png`,
      `${MEDIA}/saleshero/saleshero%20(5).png`,
      `${MEDIA}/saleshero/saleshero%20(6).png`,
      `${MEDIA}/saleshero/saleshero%20(7).png`,
      `${MEDIA}/saleshero/saleshero%20(8).png`,
      `${MEDIA}/saleshero/saleshero%20(9).png`,
      `${MEDIA}/saleshero/saleshero%20(10).png`,
      `${MEDIA}/saleshero/saleshero%20(17).png`,
      `${MEDIA}/saleshero/saleshero%20(18).png`,
      `${MEDIA}/saleshero/saleshero%20(19).png`
    ],
    challenge:
      "The biggest challenge was generating sales messages that read as genuinely written by a human — pulled from each prospect's actual recent LinkedIn activity rather than templates — while keeping outreach compliant with LinkedIn's automation policies and the operating surface light enough to live entirely inside a Chrome extension.",
    impact:
      "SalesHero replaces template-based outreach with personalised, AI-drafted messages tied to each prospect's real LinkedIn activity, helping B2B sales teams improve reply rates and reducing the manual research time required per prospect.",
    gallery: [`${MEDIA}/saleshero/saleshero%20(20).png`],
    responsive: [
      `${MEDIA}/saleshero/saleshero%20(11).png`,
      `${MEDIA}/saleshero/saleshero%20(12).png`,
      `${MEDIA}/saleshero/saleshero%20(13).png`,
      `${MEDIA}/saleshero/saleshero%20(14).png`,
      `${MEDIA}/saleshero/saleshero%20(15).png`,
      `${MEDIA}/saleshero/saleshero%20(16).png`
    ],
    techStack: [
      "React", "TypeScript", "Node.js", "Chrome Extension", "OpenAI API",
      "LinkedIn API", "PostgreSQL", "AWS", "Tailwind CSS", "Figma"
    ],
    liveUrl: "https://www.saleshero.io/"
  },
  {
    id: "bushel",
    number: "04",
    title: "Bushel",
    category: "SaaS",
    description: "Farm management and financial platform with field-level profitability, grain contracts, and agribusiness payments.",
    image: `${MEDIA}/bushel/bushel-web%20(1).png`,
    date: "Dec 2024",
    location: "Global",
    tags: ["AGRITECH", "FARM MANAGEMENT", "FINANCIAL SOFTWARE", "INTEGRATIONS"],
    overview:
      "Bushel is a farm management and financial software platform built for grain farmers, providing field-level profitability tracking, grain contract management, and digital agribusiness payments. The platform integrates with the broader Bushel Network — including 3,500+ grain facilities, John Deere Operations Center, and Climate FieldView — and includes a banking product (Bushel Business Account) tailored for agricultural operations.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "8 hours",
        tasks: ["User Research", "Farm Management Study", "Competitive Analysis"]
      },
      {
        phase: "Strategy",
        hours: "16 hours",
        tasks: ["Information Architecture", "Wireframing", "Database Design"]
      },
      {
        phase: "Solution",
        hours: "56 hours",
        tasks: ["Frontend Development", "Backend Integration", "Testing & Optimization"]
      }
    ],
    concepts: [
      `${MEDIA}/bushel/bushel-web%20(1).png`,
      `${MEDIA}/bushel/bushel-web%20(2).png`,
      `${MEDIA}/bushel/bushel-web%20(3).png`,
      `${MEDIA}/bushel/bushel-web%20(4).png`,
      `${MEDIA}/bushel/bushel-web%20(5).png`,
      `${MEDIA}/bushel/bushel-web%20(6).png`,
      `${MEDIA}/bushel/bushel-web%20(7).png`,
      `${MEDIA}/bushel/bushel-web%20(8).png`,
      `${MEDIA}/bushel/bushel-web%20(9).png`,
      `${MEDIA}/bushel/bushel-web%20(10).png`,
      `${MEDIA}/bushel/bushel-mob%20(1).png`,
      `${MEDIA}/bushel/bushel-mob%20(2).png`
    ],
    challenge:
      "The challenge was building a single platform that consolidates field-level operational data, grain contract tracking, and farm financials for farmers who already work across multiple equipment systems and grain facilities — without forcing them to manually sync data between John Deere, Climate FieldView, and 3,500+ buyer facilities in the Bushel Network.",
    impact:
      "Bushel gives grain farmers a unified view of profitability across fields, contracts, and finances, with deep integrations into the equipment and facility systems they already use — removing manual record-keeping and improving day-to-day operational decision-making.",
    gallery: [`${MEDIA}/bushel/cover.png`],
    responsive: [
      `${MEDIA}/bushel/bushel-mob%20(1).png`,
      `${MEDIA}/bushel/bushel-mob%20(2).png`,
      `${MEDIA}/bushel/bushel-mob%20(3).png`,
      `${MEDIA}/bushel/bushel-mob%20(4).png`,
      `${MEDIA}/bushel/bushel-mob%20(5).png`,
      `${MEDIA}/bushel/bushel-mob%20(6).png`,
      `${MEDIA}/bushel/bushel-mob%20(7).png`,
      `${MEDIA}/bushel/bushel-mob%20(8).png`,
      `${MEDIA}/bushel/bushel-mob%20(9).png`,
      `${MEDIA}/bushel/bushel-mob%20(10).png`,
      `${MEDIA}/bushel/bushel-mob%20(11).png`,
      `${MEDIA}/bushel/bushel-mob%20(12).png`
    ],
    techStack: [
      "React", "Node.js", "Webflow", "HubSpot", "John Deere API",
      "Climate FieldView API", "PostgreSQL", "Tailwind CSS", "Figma"
    ],
    liveUrl: "https://bushelfarm.com/"
  },
  {
    id: "olio",
    number: "05",
    title: "Olio",
    category: "Web",
    description: "Community food-sharing app connecting neighbours and retailers to redistribute surplus food instead of binning it.",
    image: `${MEDIA}/olio/olio-phone%20(3).png`,
    date: "Nov 2024",
    location: "UK",
    tags: ["MOBILE APP", "SHARING ECONOMY", "FOOD WASTE", "COMMUNITY"],
    overview:
      "Olio is a community sharing app where neighbours and local businesses give away surplus food and household items for free. The platform combines a mobile-first listing experience, a Food Waste Heroes volunteer programme that collects surplus from businesses, and partnerships with major UK retailers — including Tesco, Sainsbury's, Pret, Iceland, and ASDA — to redistribute food that would otherwise go to landfill.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "6 hours",
        tasks: ["Market Research", "User Interviews", "Sustainability Study"]
      },
      {
        phase: "Strategy",
        hours: "12 hours",
        tasks: ["User Journeys", "App Architecture", "Design System"]
      },
      {
        phase: "Solution",
        hours: "48 hours",
        tasks: ["UI/UX Design", "Prototype Development", "User Testing & Refinement"]
      }
    ],
    concepts: [
      `${MEDIA}/olio/olio-phone%20(1).png`,
      `${MEDIA}/olio/olio-phone%20(2).png`,
      `${MEDIA}/olio/olio-phone%20(3).png`,
      `${MEDIA}/olio/olio-phone%20(4).png`,
      `${MEDIA}/olio/olio-phone%20(5).png`,
      `${MEDIA}/olio/olio-phone%20(6).png`,
      `${MEDIA}/olio/olio-phone%20(7).png`,
      `${MEDIA}/olio/olio-phone%20(8).png`,
      `${MEDIA}/olio/olio-phone%20(9).png`,
      `${MEDIA}/olio/olio-phone%20(10).png`,
      `${MEDIA}/olio/olio-phone%20(11).png`
    ],
    challenge:
      "The main challenge was creating an intuitive mobile experience that encourages community participation while addressing trust, safety, and pickup logistics — users needed to easily list items, find local offers, and arrange handovers within a single, engaging interface that works for both casual neighbours and high-volume Food Waste Hero volunteers.",
    impact:
      "Olio has grown to millions of users globally and helped divert significant volumes of food from landfill through a combination of neighbour-to-neighbour sharing and large-scale retail partnerships, with consistently strong app-store ratings on iOS and Android.",
    gallery: [`${MEDIA}/olio/cover.png`],
    responsive: [
      `${MEDIA}/olio/olio-mob%20(1).png`,
      `${MEDIA}/olio/olio-mob%20(2).png`,
      `${MEDIA}/olio/olio-mob%20(3).png`,
      `${MEDIA}/olio/olio-mob%20(4).png`,
      `${MEDIA}/olio/olio-mob%20(5).png`,
      `${MEDIA}/olio/olio-mob%20(6).png`,
      `${MEDIA}/olio/olio-mob%20(7).png`,
      `${MEDIA}/olio/olio-mob%20(8).png`,
      `${MEDIA}/olio/olio-mob%20(9).png`,
      `${MEDIA}/olio/olio-mob%20(10).png`
    ],
    techStack: [
      "React Native", "iOS Native", "Android Native", "TypeScript",
      "Firebase", "Stripe", "Mapbox", "Figma"
    ],
    liveUrl: "https://olioapp.com/en/"
  },
  {
    id: "glamping",
    number: "06",
    title: "Glamping Hub",
    category: "SaaS",
    description: "Global marketplace for 17,000+ unique outdoor stays, with host dashboards and real-time availability.",
    image: `${MEDIA}/glamping/glamping-web%20(16).png`,
    date: "Oct 2024",
    location: "Europe",
    tags: ["TRAVEL MARKETPLACE", "BOOKING PLATFORM", "HOSPITALITY", "UI/UX"],
    overview:
      "Glamping Hub is a global online marketplace for booking unique outdoor accommodations — treehouses, yurts, geodesic domes, cabins, and tipis across six continents. The platform features 17,000+ verified stays, a host dashboard for property owners to list and manage their properties, search and filtering by stay type and location, gift cards, and a lowest-price guarantee.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "10 hours",
        tasks: ["Travel Industry Research", "User Personas", "Competitive Benchmarking"]
      },
      {
        phase: "Strategy",
        hours: "14 hours",
        tasks: ["Booking Flow Design", "Information Architecture", "Visual Strategy"]
      },
      {
        phase: "Solution",
        hours: "60 hours",
        tasks: ["Frontend Development", "Payment Integration", "Performance Optimization"]
      }
    ],
    concepts: [
      `${MEDIA}/glamping/glamping-web%20(1).png`,
      `${MEDIA}/glamping/glamping-web%20(2).png`,
      `${MEDIA}/glamping/glamping-web%20(3).png`,
      `${MEDIA}/glamping/glamping-web%20(4).png`,
      `${MEDIA}/glamping/glamping-web%20(5).png`,
      `${MEDIA}/glamping/glamping-web%20(6).png`,
      `${MEDIA}/glamping/glamping-web%20(7).png`,
      `${MEDIA}/glamping/glamping-web%20(8).png`,
      `${MEDIA}/glamping/glamping-web%20(9).png`,
      `${MEDIA}/glamping/glamping-web%20(10).png`,
      `${MEDIA}/glamping/glamping-mob%20(1).png`,
      `${MEDIA}/glamping/glamping-mob%20(2).png`
    ],
    challenge:
      "The challenge was designing a booking platform that balances feature richness with simplicity — showcasing visually-driven, niche outdoor accommodation while keeping search, filtering, and checkout fast and intuitive for travellers unfamiliar with the glamping format. Supporting both two-sided marketplace flows (host listings and traveller bookings) added significant complexity.",
    impact:
      "Glamping Hub has grown into the leading global marketplace for unique outdoor stays, with 17,000+ properties across six continents and a strong host community — establishing the brand as the category-defining player in the glamping space.",
    gallery: [`${MEDIA}/glamping/glamping-cover.png`],
    responsive: [
      `${MEDIA}/glamping/glamping-mob%20(1).png`,
      `${MEDIA}/glamping/glamping-mob%20(2).png`,
      `${MEDIA}/glamping/glamping-mob%20(3).png`,
      `${MEDIA}/glamping/glamping-mob%20(4).png`,
      `${MEDIA}/glamping/glamping-mob%20(5).png`,
      `${MEDIA}/glamping/glamping-mob%20(6).png`,
      `${MEDIA}/glamping/glamping-mob%20(7).png`,
      `${MEDIA}/glamping/glamping-mob%20(8).png`,
      `${MEDIA}/glamping/glamping-mob%20(9).png`
    ],
    techStack: [
      "React", "Next.js", "Stripe", "Mapbox", "Framer Motion", "PostgreSQL", "Tailwind CSS"
    ],
    liveUrl: "https://glampinghub.com/"
  },
  {
    id: "curogram",
    number: "07",
    title: "Curogram",
    category: "SaaS",
    description: "HIPAA-compliant patient communication platform with two-way SMS, telemedicine, digital intake, and text-to-pay.",
    image: `${MEDIA}/curogram/curogram-web%20(3).png`,
    date: "Sep 2024",
    location: "USA",
    tags: ["HEALTHCARE SAAS", "PATIENT ENGAGEMENT", "TELEMEDICINE", "HIPAA"],
    overview:
      "Curogram is an all-in-one HIPAA-compliant patient communication platform for medical practices, combining two-way SMS messaging, automated appointment reminders, online intake forms, telemedicine, mass messaging, and text-to-pay. The platform integrates with virtually any EMR and supports VOIP, helping clinics streamline patient communication while maintaining SOC 2 and HIPAA compliance.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "12 hours",
        tasks: ["Healthcare Industry Analysis", "Compliance Research", "User Interviews"]
      },
      {
        phase: "Strategy",
        hours: "18 hours",
        tasks: ["HIPAA Architecture", "Data Security Design", "User Workflows"]
      },
      {
        phase: "Solution",
        hours: "72 hours",
        tasks: ["Secure Frontend Development", "Backend Integration", "Security Audit & Testing"]
      }
    ],
    concepts: [
      `${MEDIA}/curogram/curogram-web%20(1).png`,
      `${MEDIA}/curogram/curogram-web%20(2).png`,
      `${MEDIA}/curogram/curogram-web%20(3).png`,
      `${MEDIA}/curogram/curogram-web%20(4).png`,
      `${MEDIA}/curogram/curogram-web%20(5).png`,
      `${MEDIA}/curogram/curogram-web%20(6).png`,
      `${MEDIA}/curogram/curogram-web%20(7).png`,
      `${MEDIA}/curogram/curogram-web%20(8).png`,
      `${MEDIA}/curogram/curogram-web%20(9).png`,
      `${MEDIA}/curogram/curogram-web%20(10).png`,
      `${MEDIA}/curogram/curogram-web%20(11).png`,
      `${MEDIA}/curogram/curogram-web%20(12).png`,
      `${MEDIA}/curogram/curogram-web%20(13).png`
    ],
    challenge:
      "The primary challenge was building a HIPAA-compliant patient-communication platform without sacrificing user experience — implementing robust security and compliance while keeping the interface intuitive for both clinical staff and patients across multiple touchpoints (SMS, telemedicine, intake, payments) and integrating cleanly with virtually any EMR a practice already uses.",
    impact:
      "Curogram helps medical practices reduce no-shows through automated reminders, accept payments via text, and run telemedicine and digital intake without separate tools — while maintaining SOC 2 and HIPAA compliance and integrating with the EMRs clinics already rely on.",
    gallery: [`${MEDIA}/curogram/cover%20curogram.png`],
    responsive: [
      `${MEDIA}/curogram/currogram-mob%20(1).png`,
      `${MEDIA}/curogram/currogram-mob%20(2).png`,
      `${MEDIA}/curogram/currogram-mob%20(3).png`,
      `${MEDIA}/curogram/currogram-mob%20(4).png`,
      `${MEDIA}/curogram/currogram-mob%20(5).png`,
      `${MEDIA}/curogram/currogram-mob%20(6).png`,
      `${MEDIA}/curogram/currogram-mob%20(7).png`,
      `${MEDIA}/curogram/currogram-mob%20(8).png`,
      `${MEDIA}/curogram/currogram-mob%20(9).png`,
      `${MEDIA}/curogram/currogram-mob%20(10).png`
    ],
    techStack: [
      "React", "Node.js", "Express", "Twilio", "EMR Integrations",
      "VOIP", "PostgreSQL", "AWS", "HIPAA-Compliant Infrastructure"
    ],
    liveUrl: "https://curogram.com"
  },
  {
    id: "carbonmade",
    number: "08",
    title: "Carbonmade",
    category: "SaaS",
    description: "No-code portfolio builder for creative professionals with unlimited media, 4K video, and custom domains.",
    image: `${MEDIA}/carbonmade/carbon-web%20(2).png`,
    date: "Aug 2024",
    location: "USA",
    tags: ["PORTFOLIO PLATFORM", "CREATIVE SAAS", "NO-CODE BUILDER", "WEB HOSTING"],
    overview:
      "Carbonmade is a long-running portfolio website builder for creative professionals — designers, illustrators, photographers, and 3D artists. The platform offers a drag-and-drop, no-code builder with unlimited media uploads, 4K video support, custom domain hosting, and mobile-responsive themes. Operating since 2005 with over 2 million users, Carbonmade has become a category staple for creative portfolios.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "9 hours",
        tasks: ["Creative Industry Research", "Portfolio Best Practices", "User Personas Analysis"]
      },
      {
        phase: "Strategy",
        hours: "15 hours",
        tasks: ["Template Strategy", "Customization Framework", "User Workflows"]
      },
      {
        phase: "Solution",
        hours: "58 hours",
        tasks: ["Frontend Development", "Template Engine", "Publishing System"]
      }
    ],
    concepts: [
      `${MEDIA}/carbonmade/carbon-web%20(1).png`,
      `${MEDIA}/carbonmade/carbon-web%20(2).png`,
      `${MEDIA}/carbonmade/carbon-web%20(3).png`,
      `${MEDIA}/carbonmade/carbon-web%20(4).png`,
      `${MEDIA}/carbonmade/carbon-web%20(5).png`,
      `${MEDIA}/carbonmade/carbon-web%20(6).png`,
      `${MEDIA}/carbonmade/carbon-web%20(7).png`,
      `${MEDIA}/carbonmade/carbon-web%20(8).png`,
      `${MEDIA}/carbonmade/carbon-web%20(9).png`,
      `${MEDIA}/carbonmade/carbon-web%20(10).png`,
      `${MEDIA}/carbonmade/carbon-mob%20(1).png`,
      `${MEDIA}/carbonmade/carbon-mob%20(2).png`
    ],
    challenge:
      "The main challenge was creating a platform that caters to creatives with varying technical skills while providing enough flexibility for professionals to customise their portfolios — balancing template constraints with creative freedom and high-quality media delivery (4K video, high-res images, unlimited uploads) at scale.",
    impact:
      "Carbonmade has powered portfolios for over 2 million creative professionals over two decades, supporting unlimited media uploads, 4K video, and custom domains — and has remained a trusted choice for designers and artists building their online presence.",
    gallery: [`${MEDIA}/carbonmade/cover%20carbonmade.png`],
    responsive: [
      `${MEDIA}/carbonmade/carbon-mob%20(1).png`,
      `${MEDIA}/carbonmade/carbon-mob%20(2).png`,
      `${MEDIA}/carbonmade/carbon-mob%20(3).png`,
      `${MEDIA}/carbonmade/carbon-mob%20(4).png`,
      `${MEDIA}/carbonmade/carbon-mob%20(5).png`,
      `${MEDIA}/carbonmade/carbon-mob%20(6).png`,
      `${MEDIA}/carbonmade/carbon-mob%20(7).png`
    ],
    techStack: [
      "React", "Node.js", "Bunny CDN", "MongoDB", "Stripe", "AWS", "Tailwind CSS", "Figma"
    ],
    liveUrl: "https://carbonmade.com"
  },
  {
    id: "loopiq",
    number: "09",
    title: "Loopiq",
    category: "SaaS",
    description: "Customer engagement SaaS with journey mapping, automated workflows, and real-time analytics dashboards.",
    image: `${MEDIA}/loopiq/loopiq-web%20(1).png`,
    date: "Jul 2024",
    location: "UK",
    tags: ["SAAS", "CUSTOMER ENGAGEMENT", "WORKFLOW AUTOMATION", "ANALYTICS"],
    overview:
      "Loopiq is a customer engagement SaaS designed to help businesses manage customer journeys and engagement cycles. The platform focuses on automated workflows, journey mapping, and analytics dashboards for marketing and customer success teams looking to consolidate engagement tooling into a single workspace.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "11 hours",
        tasks: ["SaaS Market Research", "Workflow Analysis", "Stakeholder Interviews"]
      },
      {
        phase: "Strategy",
        hours: "17 hours",
        tasks: ["Dashboard Design", "Analytics Strategy", "Integration Planning"]
      },
      {
        phase: "Solution",
        hours: "65 hours",
        tasks: ["Full-Stack Development", "Analytics Engine", "API Integration"]
      }
    ],
    concepts: [
      `${MEDIA}/loopiq/loopiq-web%20(1).png`,
      `${MEDIA}/loopiq/loopiq-web%20(2).png`,
      `${MEDIA}/loopiq/loopiq-web%20(3).png`,
      `${MEDIA}/loopiq/loopiq-web%20(4).png`,
      `${MEDIA}/loopiq/loopiq-web%20(5).png`,
      `${MEDIA}/loopiq/loopiq-web%20(6).png`,
      `${MEDIA}/loopiq/loopiq-web%20(7).png`,
      `${MEDIA}/loopiq/loopiq-web%20(8).png`,
      `${MEDIA}/loopiq/loopiq-web%20(9).png`,
      `${MEDIA}/loopiq/loopiq-web%20(10).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(1).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(2).png`
    ],
    challenge:
      "The challenge was visualising complex customer engagement loops in an intuitive way while presenting actionable analytics — making sophisticated journey data accessible to non-technical operators without sacrificing depth for power users.",
    impact:
      "Loopiq helps marketing and customer success teams automate repetitive engagement workflows and surface insights from their customer data without manual analysis or stitching together multiple point tools.",
    gallery: [`${MEDIA}/loopiq/cover.png`],
    responsive: [
      `${MEDIA}/loopiq/loopiq-mob%20(1).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(2).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(3).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(4).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(5).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(6).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(7).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(8).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(9).png`,
      `${MEDIA}/loopiq/loopiq-mob%20(10).png`
    ],
    techStack: [
      "React", "TypeScript", "Node.js", "PostgreSQL", "GraphQL", "AWS", "Vercel", "Tailwind CSS"
    ],
    liveUrl: "https://loop-iq-prod.vercel.app/"
  },
  {
    id: "rallytyper",
    number: "10",
    title: "RallyTyper",
    category: "Web",
    description: "Browser-based multiplayer typing game with real-time WPM feedback and competitive head-to-head races.",
    image: `${MEDIA}/rallytyper/rally-web%20(1).png`,
    date: "Jul 2024",
    location: "Global",
    tags: ["TYPING GAME", "CASUAL GAME", "EDUCATION", "MULTIPLAYER"],
    overview:
      "RallyTyper is a browser-based casual typing game where players race cars by typing words as fast and accurately as possible. The game features real-time WPM and accuracy feedback, multiplayer racing against other players, and difficulty levels from beginner to advanced — combining gamification with practical typing practice in a free, no-download format.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "6 hours",
        tasks: ["Game research", "Player personas", "Mechanics definition"]
      },
      {
        phase: "Strategy",
        hours: "12 hours",
        tasks: ["Level design", "Reward loops", "Monetization planning"]
      },
      {
        phase: "Solution",
        hours: "48 hours",
        tasks: ["Prototype", "Mobile performance tuning", "Playtesting & polish"]
      }
    ],
    concepts: [
      `${MEDIA}/rallytyper/rally-web%20(1).png`,
      `${MEDIA}/rallytyper/rally-web%20(2).png`,
      `${MEDIA}/rallytyper/rally-web%20(3).png`,
      `${MEDIA}/rallytyper/rally-web%20(4).png`,
      `${MEDIA}/rallytyper/rally-phone%20(1).png`,
      `${MEDIA}/rallytyper/rally-phone%20(2).png`,
      `${MEDIA}/rallytyper/rally-phone%20(3).png`
    ],
    challenge:
      "Designing high-performance browser gameplay while keeping input reliable across devices, browsers, and keyboards was the key challenge. We optimised input handling and network latency to make multiplayer races feel fair and responsive on commodity hardware.",
    impact:
      "RallyTyper engages players through short, repeatable gameplay loops and competitive multiplayer races — making typing practice feel competitive rather than rote, with strong retention from beginner to advanced typists.",
    gallery: [`${MEDIA}/rallytyper/cover.png`],
    responsive: [
      `${MEDIA}/rallytyper/rally-phone%20(1).png`,
      `${MEDIA}/rallytyper/rally-phone%20(2).png`,
      `${MEDIA}/rallytyper/rally-phone%20(3).png`,
      `${MEDIA}/rallytyper/rally-phone%20(4).png`,
      `${MEDIA}/rallytyper/rally-phone%20(5).png`,
      `${MEDIA}/rallytyper/rally-phone%20(6).png`,
      `${MEDIA}/rallytyper/rally-phone%20(7).png`,
      `${MEDIA}/rallytyper/rally-phone%20(8).png`,
      `${MEDIA}/rallytyper/rally-phone%20(9).png`,
      `${MEDIA}/rallytyper/rally-phone%20(10).png`
    ],
    techStack: [
      "Unity", "WebGL", "TypeScript", "Real-time Multiplayer", "WebSockets", "Figma"
    ],
    liveUrl: "http://rallytyper.com/"
  },
  {
    id: "fyno",
    number: "11",
    title: "FynoSign",
    category: "SaaS",
    description: "Secure e-signature and document workflow platform with reusable templates and granular access controls.",
    image: `${MEDIA}/fyno/fyno-web%20(2).png`,
    date: "Jun 2024",
    location: "Remote",
    tags: ["E-SIGNATURE", "DOCUMENT WORKFLOWS", "SAAS", "SECURITY"],
    overview:
      "FynoSign is a secure e-signature and document workflow platform built for teams and small businesses. It streamlines document signing, reusable templates, and access controls with a focus on security, compliance, and ease-of-use — designed to reduce document turnaround time without the overhead of legacy e-signature platforms.",
    designProcess: [
      {
        phase: "Discovery",
        hours: "8 hours",
        tasks: ["Compliance research", "User interviews", "Flow mapping"]
      },
      {
        phase: "Strategy",
        hours: "14 hours",
        tasks: ["Security model", "Template UX", "Access controls"]
      },
      {
        phase: "Solution",
        hours: "60 hours",
        tasks: ["Frontend & backend", "Storage encryption", "Integrations"]
      }
    ],
    concepts: [
      `${MEDIA}/fyno/fyno-web%20(1).png`,
      `${MEDIA}/fyno/fyno-web%20(2).png`,
      `${MEDIA}/fyno/fyno-web%20(3).png`,
      `${MEDIA}/fyno/fyno-web%20(4).png`,
      `${MEDIA}/fyno/fyno-web%20(5).png`,
      `${MEDIA}/fyno/fyno-web%20(6).png`,
      `${MEDIA}/fyno/fyno-web%20(7).png`,
      `${MEDIA}/fyno/fyno-web%20(8).png`,
      `${MEDIA}/fyno/fyno-web%20(9).png`,
      `${MEDIA}/fyno/fyno-web%20(10).png`,
      `${MEDIA}/fyno/fyno-web%20(11).png`
    ],
    challenge:
      "Balancing security and ease-of-use for e-signature workflows while meeting regional compliance requirements was a major focus. We implemented best-practice encryption, signed audit trails, and granular access controls without making the signing experience feel heavy for end users.",
    impact:
      "FynoSign enables teams to send, sign, and manage documents securely without the overhead of legacy e-signature platforms — reducing document turnaround time and increasing the share of signatures completed on mobile.",
    gallery: [`${MEDIA}/fyno/fyonosign%20whole.png`],
    responsive: [
      `${MEDIA}/fyno/fyno-mob%20(1).png`,
      `${MEDIA}/fyno/fyno-mob%20(2).png`,
      `${MEDIA}/fyno/fyno-mob%20(3).png`,
      `${MEDIA}/fyno/fyno-mob%20(4).png`,
      `${MEDIA}/fyno/fyno-mob%20(5).png`,
      `${MEDIA}/fyno/fyno-mob%20(6).png`,
      `${MEDIA}/fyno/fyno-mob%20(7).png`,
      `${MEDIA}/fyno/fyno-mob%20(8).png`,
      `${MEDIA}/fyno/fyno-mob%20(9).png`,
      `${MEDIA}/fyno/fyno-mob%20(10).png`
    ],
    techStack: [
      "React", "Node.js", "PostgreSQL", "AWS", "Encryption Libraries", "Tailwind CSS", "Figma"
    ],
    liveUrl: "https://fynosign.com"
  }
];

/** Everything shown in the grids, the /projects page, and next-project navigation. */
export const VISIBLE_PROJECTS: Project[] = PROJECTS.filter((p) => !p.hidden);

/** Filter chips on the /projects page, derived from what is actually visible. */
export const PROJECT_CATEGORIES: string[] = Array.from(
  new Set(VISIBLE_PROJECTS.map((p) => p.category))
);
