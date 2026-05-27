export const personalInfo = {
  name: "Kartik Sharma",
  title: "Software Developer",
  roles: ["Full Stack Developer", "FPGA Hardware Engineer", "Android Developer"],
  tagline: "Building robust systems — from web stacks to silicon.",
  email: "kartik1507sharma@gmail.com",
  phone: "+91 7976015270",
  location: "Jaipur, Rajasthan",
  linkedin: "https://www.linkedin.com/in/kartik-sharma-923982257",
  github: "https://github.com/BIT-PYRO",
  resumeUrl: "https://drive.google.com/file/d/1AnLwoeYNfrXsIJpRH7g1lOCMc-AHwems/view?usp=sharing",
};

export const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript", "C", "SystemVerilog"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "HTML5", "CSS3", "XML (Android UI)"],
  },
  {
    category: "Backend & Database",
    items: ["Django REST Framework", "FastAPI", "Firebase Firestore", "Firebase Realtime DB", "REST APIs", "PostgreSQL", "Redis", "Celery"],
  },
  {
    category: "AI & Integrations",
    items: ["Vapi AI", "Shopify Admin API", "PDF-based knowledge ingestion", "ngrok"],
  },
  {
    category: "Hardware",
    items: ["FPGA Prototyping & Validation", "Artix-7 / Nexys-4 DDR", "RTL Design", "Vivado"],
  },
  {
    category: "Tools & Platforms",
    items: ["Android Studio", "Git/GitHub", "VS Code", "Cloudinary", "Render", "Postman"],
  },
];

export const experience = [
  {
    company: "THE JANKI",
    role: "Full-Stack Developer",
    period: "January 2026 – Present",
    location: "Jaipur, Rajasthan",
    type: "Internship",
    points: [
      "Built end-to-end inventory and product sheet platform for a jewelry manufacturer, handling 500+ SKUs across multiple product lines with multi-stage stock tracking and aggregation.",
      "Engineered Django REST API with custom serializers and Next.js frontend with dynamic multi-SKU search, reducing manual catalog preparation time by ~70% compared to prior spreadsheet workflows.",
      "Implemented smart duplicate-die merge logic and Cloudinary media pipeline; print-ready output generation eliminated the need for separate design tools.",
    ],
  },
  {
    company: "SEMS Welfare Foundation",
    role: "Web Developer",
    period: "May 2024 – July 2024",
    location: "Jaipur, Rajasthan",
    type: "Internship",
    points: [
      "Developed responsive website (HTML/CSS/JS + Python backend) with REST APIs for dynamic content management, serving the foundation's public-facing digital presence.",
      "Identified and resolved a critical form-submission bug causing data loss; implemented client-side validation and secure transmission, reducing error rate to zero in production.",
    ],
  },
];

export const projects = [
  {
    title: "Janki Agent",
    tech: ["Python", "FastAPI", "Shopify Admin API", "Vapi AI", "PDF Processing", "ngrok"],
    period: "Mar – May 2026",
    category: "Web",
    desc: "Built AI-powered voice support backend for jewelry brand operations; REST APIs handle FAQ retrieval, order lookup, COD confirmation, and human-agent transfer workflows integrated with Vapi voice agents.",
    github: "https://github.com/BIT-PYRO/Janki-Agent",
    featured: true,
  },
  {
    title: "Taskify",
    tech: ["Next.js 14", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Tailwind CSS"],
    period: "2026",
    category: "Web",
    desc: "Full-stack team task manager with role-based auth (Admin/Member), per-project Kanban boards, live unread notification polling, and multi-step resignation workflow; deployed on Railway.",
    github: "https://github.com/BIT-PYRO/taskify",
    featured: true,
  },
  {
    title: "Lightweight Hashing Algorithm on FPGA",
    tech: ["SystemVerilog", "C", "Vivado", "PuTTY"],
    period: "Aug – Dec 2025",
    category: "Hardware",
    desc: "Designed and synthesized a lightweight cryptographic hashing module targeting low-power IoT constraints; completed full FPGA cycle from RTL through board bring-up on Nexys-4 DDR and validated outputs via PuTTY.",
    github: "",
    featured: true,
  },
  {
    title: "Button-Entropy Enhanced PRNG on FPGA",
    tech: ["SystemVerilog", "Vivado", "UART", "PuTTY"],
    period: "September 2025",
    category: "Hardware",
    desc: "Implemented hybrid 32-bit Galois LFSR with physical button entropy injection on Artix-7; verified randomness quality and timing via UART hex output and LED feedback.",
    github: "",
    featured: false,
  },
  {
    title: "Unifence",
    tech: ["Java", "XML", "Firebase Firestore", "Google Location APIs", "Android Studio"],
    period: "Nov 2024 – Apr 2025",
    category: "Android",
    desc: "Android app automating hostel attendance via GPS geofencing for 200+ students; role-based auth, virtual campus boundary engine, and real-time Firestore sync deployed at university hostel.",
    github: "https://github.com/BIT-PYRO/unifence",
    featured: true,
  },
  {
    title: "Aapadha Sahayog",
    tech: ["Java", "XML", "Firebase Realtime DB", "REST APIs", "Android Studio"],
    period: "Jan – Jun 2025",
    category: "Android",
    desc: "Disaster management Android app with real-time SOS alerts and incident reporting; integrated Firebase Realtime Database with location/emergency APIs and reliable offline-friendly persistence.",
    github: "https://github.com/BIT-PYRO/aapadha-sahayog",
    featured: true,
  },
];

export const education = [
  {
    school: "JK Lakshmipat University",
    degree: "B.Sc. Computer Science",
    period: "June 2022 – June 2026",
    location: "Jaipur, Rajasthan",
    detail: "CGPA: 7.005",
  },
  {
    school: "Cambridge Court High School",
    degree: "Secondary & Senior Secondary Education",
    period: "Apr 2020 – Apr 2022",
    location: "Jaipur, Rajasthan",
    detail: "10th: 94.6% | 12th: 90.8%",
  },
];

export const leadership = [
  {
    org: "TEC Spartans",
    role: "City Lead",
    period: "January 2024 – Present",
    location: "Jaipur",
  },
  {
    org: "Techfest Praudhyogeek & Sabrang",
    role: "Coordinator & Volunteer",
    period: "Sept – Oct 2023",
    location: "JK Lakshmipat University",
  },
];
