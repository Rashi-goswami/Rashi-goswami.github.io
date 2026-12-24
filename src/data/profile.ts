/**
 * Centralized portfolio data for Rashi Goswami (MEMORY_).
 * Populated from user details and resume.
 */

export interface SkillBar {
  label: string;
  code: string;
  level: number; // 0 to 10 blocks
  note: string;
}

export interface StatItem {
  value: string;
  label: string;
  sub: string;
  icon: "trophy" | "shield" | "terminal" | "chip";
}

export interface ExperienceItem {
  role: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  tag: string;
  pdf?: string;
}

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: "shield" | "skull" | "compass" | "terminal" | "chip" | "star" | "trophy";
  unlocked: boolean;
  secret?: boolean;
}

export interface SocialChannel {
  label: string;
  handle: string;
  href: string;
  icon: "github" | "linkedin" | "shield" | "mail" | "globe" | "code";
  freq: string;
  group: "DIRECT" | "ARENA";
  copyable?: string;
}

export interface ShowcaseCard {
  slug: string;
  title: string;
  category: "SEC" | "CODE" | "GAME" | "TOOL" | "WEB";
  status: string;
  rarity: string;
  description: string;
  stack: string[];
  repo?: string;
  demo?: string;
  artVariant: "dungeon" | "radar" | "shell" | "circuit";
}

export const PROFILE = {
  // Brand & OS Identity
  brand: "MEMORY_",
  osVersion: "OS v1.0 // MONO-PIX",
  sectorTitle: "SECTOR_00 // HUB",
  metaDescription:
    "Rashi Goswami — Cyber Security Student. Breaking, fixing and enjoying new hobbies. Monochrome pixel-art portfolio.",

  // Hero & Player Identity
  firstName: "RASHI",
  lastName: "GOSWAMI",
  handle: "memoryoficarus",
  roleBadge: "CYBER SECURITY STUDENT",
  location: "NEW DELHI, INDIA",
  tagline: "breaking, fixing and enjoying new hobbies.",
  pillars: ["CYBERSECURITY", "CTFs", "AI SECURITY", "CODE & DESIGN"],

  // Player Dossier
  dossierHeading: "A UG student.\nA curious builder.",
  level: "LV.2029",
  status: "OPEN TO INTERNSHIPS",
  specialty: "BE CSE (HONS.) SEC",
  bioParagraphs: [
    "A UG student currently pursuing B.E. CSE (Hons.) with specialization in Cyber Security at Chandigarh University, Mohali (2025–2029).",
    "Active CTF participant ranked Top 5% on TryHackMe with 2 TryHackMe certifications, working across C, C++, Python, JavaScript, networking, Linux, AI security, and graphic design. Currently providing technical support and design at CPSET."
  ],

  // Resume & Primary Links
  resumePath: "assets/resume.pdf",
  primaryGithub: "https://github.com/Rashi-goswami",

  // Segmented Skill Matrix (from resume, 0..10 blocks)
  skills: [
    { label: "CYBER SECURITY", code: "SEC", level: 8, note: "Threat analysis, auth, encryption, CIA triad, CTFs" },
    { label: "AI & AI SECURITY", code: "AI", level: 7, note: "LLMs, Generative AI basics, AI security concepts" },
    { label: "NETWORKING & OS", code: "NET", level: 7, note: "OSI/TCP-IP, DNS, HTTP/S, Linux CLI, permissions" },
    { label: "PROGRAMMING", code: "DEV", level: 7, note: "C, C++, Python, JavaScript, HTML, CSS" },
    { label: "TOOLS & DESIGN", code: "GFX", level: 7, note: "Git, GitHub, VS Code, Canva, Illustrator, Photoshop" },
    { label: "TECH SUPPORT", code: "OPS", level: 8, note: "Troubleshooting, communication, teamwork" }
  ] satisfies SkillBar[],

  // Equipped Tools / Loadout Chips (from resume)
  loadout: [
    "C",
    "C++",
    "PYTHON",
    "JAVASCRIPT",
    "HTML",
    "CSS",
    "LINUX",
    "TCP/IP",
    "DNS",
    "HTTP/HTTPS",
    "AI_SECURITY",
    "LLMS",
    "GIT",
    "GITHUB",
    "VS_CODE",
    "CANVA",
    "ILLUSTRATOR",
    "PHOTOSHOP"
  ],

  // Experience / Quest Log (from resume)
  experience: [
    {
      role: "Technical Support & Graphic Designer",
      org: "CPSET (Centre for Privacy & Security in Emerging Technologies)",
      location: "Punjab",
      period: "AUG 2026 — PRESENT",
      bullets: [
        "Provide technical support and troubleshooting to keep day-to-day research operations running smoothly.",
        "Design graphics for centre activities and communications using Canva, Adobe Illustrator, and Photoshop.",
        "Work alongside a team focused on privacy and security research."
      ]
    },
    {
      role: "Volunteer Social Intern",
      org: "Hamari Pahchan Foundation",
      location: "New Delhi",
      period: "JUN 2026 — JUL 2026",
      bullets: [
        "Completed 60+ hours of volunteer work; designed campaign poster and LinkedIn creative for GadgetShala.",
        "Set up a Milaap fundraiser (₹10,000 target) and joined the Green Thumb plantation drive.",
        "Authored 'Digital Literacy: The Bridge Between Opportunity and Inequality' for Window of the Future magazine."
      ]
    }
  ] satisfies ExperienceItem[],

  // Education (from resume)
  education: [
    {
      degree: "B.E. CSE (Hons.) — Cyber Security",
      school: "Chandigarh University, Mohali, Punjab",
      period: "2025 — 2029 (EXPECTED)"
    },
    {
      degree: "Class XII (CBSE, Non-Medical)",
      school: "Shiksha Bharati Public School, New Delhi",
      period: "2024"
    },
    {
      degree: "Class X (CBSE)",
      school: "Shiksha Bharati Public School, New Delhi",
      period: "2022"
    }
  ] satisfies EducationItem[],

  // Certifications (from resume + user update)
  certifications: [
    {
      name: "AI Security Certificate",
      issuer: "TryHackMe · 13 Dec 2026 · 19h 15m",
      tag: "PDF ↗",
      pdf: "assets/thm-ai-security.pdf"
    },
    {
      name: "Pre Security Certificate",
      issuer: "TryHackMe · 17 Nov 2026 · 19h 10m",
      tag: "PDF ↗",
      pdf: "assets/thm-pre-security.pdf"
    },
    { name: "Generative AI: Intro to Large Language Models", issuer: "Course Cert", tag: "AI" },
    { name: "Software Foundation Course — C++", issuer: "Course Cert", tag: "C++" },
    { name: "Programming Foundations: JS, HTML & CSS", issuer: "Course Cert", tag: "WEB" }
  ] satisfies CertificationItem[],

  // Arcade High-Score Stats (updated with user's Top 5% & 2 THM certs)
  stats: [
    { value: "TOP 5%", label: "TRYHACKME", sub: "2 THM CERTIFICATIONS", icon: "shield" },
    { value: "#36", label: "NOOB VILLAGE CTF", sub: "OUT OF 1,200 (TCM)", icon: "trophy" },
    { value: "#43", label: "ATTACK & DEFENSE", sub: "TOP 50 CTF FINISH", icon: "terminal" },
    { value: "60+ HRS", label: "VOLUNTEERING", sub: "HAMARI PAHCHAN", icon: "chip" }
  ] satisfies StatItem[],

  // Resume achievements + interactive site secret badges
  achievements: [
    {
      id: "thm-top5",
      title: "THM TOP 5%",
      desc: "Ranked top 5% on TryHackMe with 2 THM certifications.",
      icon: "shield",
      unlocked: true
    },
    {
      id: "noob-village",
      title: "NOOB VILLAGE #36",
      desc: "36th out of 1,200 in TCM Security's international CTF.",
      icon: "trophy",
      unlocked: true
    },
    {
      id: "ad-ctf",
      title: "A&D TOP 50",
      desc: "Ranked #43 in an Attack and Defense CTF.",
      icon: "star",
      unlocked: true
    },
    {
      id: "biteezy-pitch",
      title: "PITCH FINALIST",
      desc: "Top 10 finalist in a pitch competition for Biteezy.",
      icon: "chip",
      unlocked: true
    },
    {
      id: "secleaf",
      title: "SECLEAF Q4 CTF",
      desc: "Ranked #300 in the Secleaf Q4 CTF competition.",
      icon: "shield",
      unlocked: true
    },
    {
      id: "explorer",
      title: "WORLD WALKER",
      desc: "Move the pixel explorer in SECTOR_00.",
      icon: "compass",
      unlocked: false,
      secret: true
    },
    {
      id: "chip",
      title: "DATA SCAVENGER",
      desc: "Collect the hidden data chip in the ruins.",
      icon: "chip",
      unlocked: false,
      secret: true
    },
    {
      id: "root",
      title: "SHELL ACCESS",
      desc: "Open the terminal overlay and run a command.",
      icon: "terminal",
      unlocked: false,
      secret: true
    },
    {
      id: "glitch",
      title: "ICE BREAKER",
      desc: "Trigger a secret command inside the terminal.",
      icon: "skull",
      unlocked: false,
      secret: true
    }
  ] satisfies Achievement[],

  // Real profile links from user (no phone number published)
  commsHeadline: "Have a quest in mind?",
  commsSub: "Open for cybersecurity & backend internships, CTFs, collaborations, or swapping notes.",
  socials: [
    {
      label: "EMAIL",
      handle: "rashigoswami30042007@gmail.com",
      href: "mailto:rashigoswami30042007@gmail.com",
      icon: "mail",
      freq: "144.8 MHz",
      group: "DIRECT",
      copyable: "rashigoswami30042007@gmail.com"
    },
    {
      label: "LINKEDIN",
      handle: "/in/rashi-goswami",
      href: "https://www.linkedin.com/in/rashi-goswami/",
      icon: "linkedin",
      freq: "145.2 MHz",
      group: "DIRECT"
    },
    {
      label: "TRYHACKME",
      handle: "@memoryoficarus · Top 5%",
      href: "https://tryhackme.com/p/memoryoficarus",
      icon: "shield",
      freq: "146.0 MHz",
      group: "ARENA"
    },
    {
      label: "GITHUB",
      handle: "@Rashi-goswami",
      href: "https://github.com/Rashi-goswami",
      icon: "github",
      freq: "146.4 MHz",
      group: "ARENA"
    },
    {
      label: "CODEFORCES",
      handle: "@Rashi_30",
      href: "https://codeforces.com/profile/Rashi_30",
      icon: "code",
      freq: "147.1 MHz",
      group: "ARENA"
    },
    {
      label: "LEETCODE",
      handle: "@memory_27",
      href: "https://leetcode.com/u/memory_27/",
      icon: "code",
      freq: "147.8 MHz",
      group: "ARENA"
    }
  ] satisfies SocialChannel[],

  // No fake placeholder projects — real profile cards complementing content/projects/
  placeholderProjects: [
    {
      slug: "thm-labs",
      title: "TryHackMe Security Labs",
      category: "SEC",
      status: "TOP 5% · 2 CERTS",
      rarity: "EPIC",
      description: "Active hands-on cybersecurity learning on TryHackMe — AI Security & Pre Security certified, practicing recon, Linux, and CTF rooms.",
      stack: ["TRYHACKME", "LINUX", "AI SEC", "CTFs"],
      demo: "https://tryhackme.com/p/memoryoficarus",
      artVariant: "radar"
    },
    {
      slug: "cp-grind",
      title: "Problem Solving Arena",
      category: "CODE",
      status: "ACTIVE GRIND",
      rarity: "RARE",
      description: "Consistent algorithmic practice and contests across Codeforces (Rashi_30) and LeetCode (memory_27) using C++ and Python.",
      stack: ["C++", "PYTHON", "DSA", "CP"],
      demo: "https://leetcode.com/u/memory_27/",
      repo: "https://codeforces.com/profile/Rashi_30",
      artVariant: "shell"
    }
  ] satisfies ShowcaseCard[],

  // Footer
  footerCopy: "RASHI GOSWAMI // MEMORY_",
  footerSub: "BREAKING, FIXING & ENJOYING NEW HOBBIES",
  sourceUrl: "https://github.com/Rashi-goswami"
};
