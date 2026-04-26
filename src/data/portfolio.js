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
  resumeUrl: "https://drive.google.com/file/d/1AnLwoeYNfrXsIJpRH7g1lOCMc-AHwems/view?usp=drive_link",
};

export const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "C", "SystemVerilog", "JavaScript"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "HTML5", "CSS3", "XML (Android UI)"],
  },
  {
    category: "Backend & Database",
    items: ["Django REST Framework", "Firebase Firestore", "REST APIs", "PostgreSQL", "Redis", "Celery"],
  },
  {
    category: "Hardware",
    items: ["FPGA Prototyping & Validation", "Board-Level Integration", "Root Cause Analysis", "RTL Design"],
  },
  {
    category: "Tools & Platforms",
    items: ["VS Code", "Android Studio", "Vivado", "Render", "GitHub", "WordPress", "Cloudinary"],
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
      "Built a full-stack product sheet app for jewelry manufacturing: master SKU management, SKU aggregation, multi-stage stock tracking.",
      "Designed Django REST API with custom serializers; Next.js frontend with dynamic forms, multi-SKU search, and print-ready outputs.",
      "Implemented smart merge logic for duplicate die entries; integrated Cloudinary media storage and Next.js proxy routing for backend images.",
    ],
  },
  {
    company: "SEMS Welfare Foundation",
    role: "Website Developer",
    period: "May 2024 – July 2024",
    location: "Jaipur, Rajasthan",
    type: "Internship",
    points: [
      "Built responsive frontend (HTML/CSS/JS) with Python backend; developed REST APIs for dynamic data retrieval and content updates.",
      "Implemented form validation, state management, and secure data transmission; debugged production issues and optimized client-server latency.",
    ],
  },
];

export const projects = [
  {
    title: "Lightweight Hashing Algorithm on FPGA",
    tech: ["SystemVerilog", "C", "Vivado", "PuTTY"],
    period: "Aug – Dec 2025",
    category: "Hardware",
    desc: "Lightweight cryptographic hashing module for low-power IoT devices. Covered the full FPGA cycle: RTL design, synthesis, validation, and board bring-up. Verified real-time outputs via PuTTY serial monitoring and test-driven validation.",
    github: "",
    featured: true,
  },
  {
    title: "Button-Entropy Enhanced PRNG on FPGA",
    tech: ["SystemVerilog", "Vivado", "UART", "PuTTY"],
    period: "September 2025",
    category: "Hardware",
    desc: "Hybrid PRNG using a 32-bit Galois LFSR with entropy injection on Nexys-4 DDR (Artix-7). Includes RTL design, synthesis, timing verification, and UART hex output. Board-level debugging via LED feedback.",
    github: "",
    featured: false,
  },
  {
    title: "Unifence",
    tech: ["Java", "XML", "Firebase Firestore", "Google Location APIs", "Android Studio"],
    period: "Nov 2024 – Apr 2025",
    category: "Android",
    desc: "GPS geofencing system for automated hostel attendance using virtual campus boundaries — eliminating manual warden office visits. Features role-based auth (Student/Warden), Firestore attendance schema, and real-time backend sync.",
    github: "",
    featured: true,
  },
  {
    title: "Aapadha Sahayog",
    tech: ["Java", "XML", "Firebase", "REST APIs", "Android Studio"],
    period: "Jan – Jun 2025",
    category: "Android",
    desc: "Disaster management Android app with real-time SOS alerts, incident reporting, and role-based workflow for citizens and authorities. Built on Firebase Realtime Database with external location/emergency APIs and secure input validation.",
    github: "",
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
