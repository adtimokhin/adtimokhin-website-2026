export const siteMetadata = {
  title: "Sasha Timokhin - Product Builder",
  description: "I build products from idea to launch. Full-stack developer who loves early-stage work - user research, design, code, and shipping.",
  url: "https://www.adtimokhin.me",
  author: "Sasha Timokhin",
};

export const hero = {
  name: "Sasha Timokhin",
  tagline: "I build products from idea to launch",
  positioningStatement: {
    paragraph1: "I love working on early-stage projects - when there's only an idea, no users, no design, no code.",
    paragraph2: "I enjoy the full cycle: user interviews, Figma design, writing code.",
    paragraph3: "I've started 4 projects, taking each from concept to working product."
  },
  currentStatus: "CS Student at University of Chicago, graduating 2026",
  cta: {
    text: "See my work",
    action: "scroll_to_projects"
  }
};

export const featuredProjects = [
  {
    id: "ayo",
    title: "AYO",
    subtitle: "Mobile app for matching at social events",
    role: "Co-founder & CTO",
    period: "April 2023 - April 2024",
    tagline: "From personal problem to 50% campus adoption",
    theCycle: {
      problem: "Identified need for better social connections at bars and events through personal experience",
      research: "Conducted 10 user interviews to validate problem and understand user needs",
      design: "Designed UI/UX in Figma, collaborated with product designer on MVP features",
      build: "Built cross-platform mobile app using React Native, Firebase, and Redux. Implemented custom matching algorithm with circular priority queue.",
      launch: "Launched on college campus and achieved 50% participation rate with 50% match success rate"
    },
    technologies: ["React Native", "Firebase", "Redux", "Firebase Functions", "Figma"],
    metrics: [
      { value: "50%", label: "participation rate" },
      { value: "50%", label: "match success" },
      { value: "10", label: "user interviews" }
    ],
    highlights: [
      "Full 0→1 journey: problem identification to launch",
      "Real user adoption and validated product-market fit",
      "Built custom backend logic with Firebase Functions",
      "Led product decisions from user research insights"
    ]
  },
  {
    id: "moneta",
    title: "Moneta",
    subtitle: "Commodity trading & receivables platform",
    role: "Technical Lead & Builder",
    period: "2024 - Present",
    tagline: "Building fintech infrastructure for supply chain finance",
    theCycle: {
      problem: "Supply chain finance in commodity trading requires complex receivables management and multi-organization workflows",
      approach: "Building production-grade fintech platform with proper audit trails, compliance, and scalability from day one",
      build: "Multi-service architecture using Docker and FastAPI. Frontend with Next.js and TypeScript. Implemented comprehensive audit logging, API versioning, authentication systems.",
      validation: "Advanced to Techstars first-round interviews. Building for real business complexity with professional engineering practices."
    },
    technologies: ["Docker", "FastAPI", "Python", "Next.js", "TypeScript", "React", "PostgreSQL", "Zustand", "shadcn/ui"],
    metrics: [
      { value: "Techstars", label: "first-round interview" }
    ],
    highlights: [
      "Multi-service backend architecture with proper service isolation",
      "Production-level features: audit trails, structured logging, API versioning",
      "Solving real fintech complexity: multi-tenancy, organization hierarchies, financial workflows",
      "Full-stack ownership: backend architecture to frontend implementation"
    ]
  },
  {
    id: "web-scraper",
    title: "Web Scraper for Designers",
    subtitle: "Desktop app for reference collection",
    role: "Solo Developer",
    period: "June - July 2025",
    tagline: "Automating designer workflows",
    theCycle: {
      problem: "Web designers manually collect website screenshots for inspiration - time-consuming and repetitive",
      solution: "Built desktop application that automatically scrapes and saves website references",
      build: "Developed using Tauri framework combining Rust backend with web frontend. Implemented scraping logic and local storage.",
      outcome: "Automated workflow saves designers hours of manual screenshot collection"
    },
    technologies: ["Tauri", "Rust", "TypeScript", "Web Scraping"],
    highlights: [
      "Different platform - desktop application vs web",
      "Solved real workflow problem for specific user group",
      "Full ownership from concept to working tool",
      "Built with Tauri - modern desktop framework"
    ]
  },
  {
    id: "client-work",
    title: "Client Website Projects",
    subtitle: "Custom development on commission",
    role: "Developer & Designer",
    period: "2021 - 2023",
    tagline: "Learning to ship for real clients",
    theCycle: {
      experience: "Built multiple websites on commission for clients",
      learning: "Learned to balance client vision with technical constraints and reality",
      process: "Full cycle: requirements gathering → design → development → delivery",
      outcome: "Developed professional client communication and project delivery skills"
    },
    technologies: ["React", "Next.js", "Spring MVC", "PostgreSQL", "Figma"],
    highlights: [
      "Client-facing experience with real deliverables",
      "Learned to manage expectations and scope",
      "Professional delivery and communication",
      "Full responsibility for success of projects"
    ]
  }
];

export const workExperience = [
  {
    company: "Things Solver",
    role: "Software Engineering Intern",
    period: "July - September 2024",
    location: "Belgrade, Serbia",
    type: "Full-Stack Development",
    keyPoints: [
      "Designed and architected human-handoff feature for AI conversations",
      "Collaborated with senior architect on implementation strategy",
      "Reduced latency 20% through performance optimization",
      "Built real-time features using WebSockets, FastAPI, Angular"
    ],
    technologies: ["FastAPI", "Angular", "WebSocket", "Python", "TypeScript"],
    metrics: [
      { value: "20%", label: "latency reduction" }
    ]
  },
  {
    company: "BuildCheck AI",
    role: "Software Engineering Intern",
    period: "January - June 2025",
    location: "Remote (San Francisco, CA)",
    type: "Full-Stack Development",
    keyPoints: [
      "Integrated analytics (PostHog) enabling data-driven decisions",
      "Built power-user features including hotkey navigation",
      "Full development cycle from design to testing",
      "Webhook implementation for account updates"
    ],
    technologies: ["TypeScript", "React", "PostHog", "Clerk", "Webhooks"]
  },
  {
    company: "Surfaice.pro",
    role: "AI Implementation Consultant Intern",
    period: "April - August 2024",
    location: "Remote (Los Angeles, CA)",
    type: "Strategy & Customer Development",
    keyPoints: [
      "Developed go-to-market strategies",
      "Customer segmentation and lead generation",
      "Learned startup operations and market penetration"
    ],
    technologies: []
  }
];

export const skills = {
  organizedByJourney: {
    userResearch: {
      title: "User Research & Product",
      capabilities: [
        "User interviews and customer development",
        "Requirements gathering and problem validation",
        "Product strategy and feature prioritization",
        "GTM strategy and market analysis"
      ],
      evidence: "10+ user interviews across projects, validated product-market fit for AYO"
    },
    design: {
      title: "Product Design",
      capabilities: [
        "UI/UX design in Figma",
        "Prototyping and user flows",
        "Design systems and component libraries",
        "Balancing user needs with technical constraints"
      ],
      tools: ["Figma", "shadcn/ui", "Tailwind CSS"],
      evidence: "Designed AYO mobile app, Moneta platform, client websites"
    },
    development: {
      title: "Full-Stack Development",
      backend: {
        languages: ["Python", "Java", "C"],
        frameworks: ["FastAPI", "Spring MVC", "Django"],
        databases: ["PostgreSQL", "Firebase"],
        infrastructure: ["Docker", "API design", "Authentication systems"]
      },
      frontend: {
        languages: ["TypeScript", "JavaScript"],
        frameworks: ["React", "Next.js", "Angular", "React Native"],
        stateManagement: ["Zustand", "Redux"],
        styling: ["Tailwind CSS", "shadcn/ui"]
      },
      systems: {
        languages: ["C"],
        areas: ["Operating Systems", "Computer Networks", "TCP/IP implementation"]
      },
      other: ["Desktop apps (Tauri)", "WebSockets", "Web scraping"],
      evidence: "Built 4 products from scratch across web, mobile, and desktop platforms"
    },
    shipping: {
      title: "Launch & Iteration",
      capabilities: [
        "Deployment and production operations",
        "Metrics tracking and analysis",
        "User feedback collection and iteration",
        "Performance optimization"
      ],
      evidence: "Launched AYO with real user adoption, optimized systems to 20% latency improvement"
    }
  }
};

export const about = {
  education: {
    institution: "University of Chicago",
    degree: "Bachelor of Science in Computer Science",
    graduationYear: "2026",
    status: "Current student, graduating 2026"
  },
  languages: [
    { language: "English", proficiency: "Fluent" },
    { language: "Russian", proficiency: "Native" },
    { language: "Serbian", proficiency: "Fluent (Cyrillic & Latin scripts)" }
  ],
  leadership: [
    {
      organization: "RUSA UChicago",
      role: "President",
      period: "February 2023 - June 2025",
      achievement: "Grew membership 50%, organized events with 60+ participants, hosted panels with prominent speakers including Oleg Tinkov"
    },
    {
      organization: "Uncommon Hacks",
      role: "Hackathon Engagement & Public Outreach",
      period: "October 2024 - June 2025",
      achievement: "Helped organize largest hackathon in UChicago history, attracted participants from across USA"
    }
  ]
};

export const contact = {
  email: "adtimokhin@gmail.com",
  linkedin: "https://www.linkedin.com/in/adtimokhin",
  github: "https://github.com/adtimokhin",
  website: "https://www.adtimokhin.me",
  cta: "Let's talk about building something"
};
