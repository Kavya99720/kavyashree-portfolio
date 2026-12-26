export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  dates: string;
  bullets: string[];
}

export interface ProjectEntry {
  title: string;
  stack: string[];
  github: string;
  description: string;
  featured: boolean;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  dates: string;
  score: string;
}

export interface CertificationItem {
  name: string;
  date?: string;
  verify?: string;
}

export interface CertificationGroup {
  issuer: string;
  items: CertificationItem[];
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  about: string;
  skills: SkillCategory[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  education: EducationEntry[];
  certifications: CertificationGroup[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
  resumeUrl: string;
}

export const profile: Profile = {
  name: "Kavyashree C V",
  title: "Generative AI & Agentic AI Engineer",
  location: "Bengaluru, Karnataka",
  about:
    "I'm a Generative AI and Agentic AI enthusiast. As a Generative AI intern at CellStrat, I design and test voice AI agents, and in my own projects I build AI agents, RAG pipelines and MCP servers that turn ideas into working apps. I learn fast, experiment constantly with tools like Claude Code, and I'm excited to grow as a Gen AI and Agentic AI engineer.",
  skills: [
    {
      category: "Languages",
      items: ["Python", "SQL", "TypeScript", "JavaScript", "Java", "Kotlin"],
    },
    {
      category: "Generative AI",
      items: [
        "LLM APIs (Groq, OpenAI, Claude, Gemini)",
        "RAG",
        "ReAct Agents",
        "Multi-Agent Orchestration",
        "MCP",
        "Prompt Engineering",
        "Voice AI Agents",
      ],
    },
    {
      category: "ML / Data",
      items: ["NLP (LDA, NMF, K-Means)", "Pandas", "Excel", "Power BI", "Tableau"],
    },
    {
      category: "Backend & Databases",
      items: [
        "FastAPI",
        "Pydantic",
        "SQLAlchemy",
        "Alembic",
        "REST APIs",
        "PostgreSQL",
        "SQLite",
      ],
    },
    {
      category: "Frontend",
      items: ["React", "Vite", "Streamlit", "Jetpack Compose"],
    },
    {
      category: "Tools & DevOps",
      items: [
        "Git",
        "Docker",
        "Pytest",
        "Vitest",
        "Playwright",
        "Railway",
        "Firebase",
        "Claude Code",
      ],
    },
  ],
  experience: [
    {
      role: "Data Science Intern (Generative AI)",
      company: "CellStrat, Bengaluru",
      dates: "Jun 2026 – Present",
      bullets: [
        "Design, prompt and test voice AI agents for e-commerce, HR recruitment, healthcare, pharma and retail use cases.",
        "Identify and document agent failures with screenshots, prompt snippets and improvement recommendations.",
        "Delivered technical webinars on Generative AI (Transformers, LLMs) and building with Claude (agents, MCP, Claude Code).",
      ],
    },
    {
      role: "Android App Development using Generative AI Intern",
      company: "Mind Matrix, Bengaluru",
      dates: "Feb 2026 – May 2026",
      bullets: [
        "Built Shaale-Vikas, an Android app in Kotlin + Jetpack Compose (MVVM) with Firebase and the Gemini API.",
      ],
    },
  ],
  projects: [
    {
      title: "Document Intelligence Platform",
      stack: ["FastAPI", "Groq", "PostgreSQL", "Docker"],
      github: "https://github.com/Kavya99720/doc-intelligence-platform",
      description:
        "Invoice data extraction with human review, backed by 212 automated tests. On a small synthetic set of 25 fictional invoices (15 dev, 10 held-out), no field was wrong.",
      featured: true,
    },
    {
      title: "ResolveOps",
      stack: [],
      github: "https://github.com/Kavya99720/resolveops",
      description:
        "LLM ops and evaluation for e-commerce support agents: the model proposes, a plain-Python gateway decides, a human approves risky cases. No unsafe action executed in 163 scored frozen runs; prompt-injection detector at 95% precision and 81% recall on a held-out set.",
      featured: true,
    },
    {
      title: "BillShield",
      stack: ["FastAPI", "React", "TypeScript", "SQLite", "MCP"],
      github: "https://github.com/Kavya99720/billshield",
      description:
        "Hospital bill auditor using RAG, a ReAct agent and MCP. A rules engine computes every amount; the LLM only explains.",
      featured: false,
    },
    {
      title: "Enterprise AI Operating System",
      stack: ["FastAPI", "PostgreSQL", "React", "Groq"],
      github: "https://github.com/Kavya99720/enterprise-ai-operating-system",
      description:
        "Routes tasks to research, planning or execution agents, with document retrieval; 96 backend tests. On fictional held-out data, the right chunk ranked first for 13 of 16 questions (top 3 for all 16) and keyword routing was right for 18 of 20 tasks.",
      featured: false,
    },
    {
      title: "Interview Prep Assistant",
      stack: ["FastAPI", "Groq", "Pytest"],
      github: "https://github.com/Kavya99720/interview-prep-assistant-suite",
      description:
        "RAG, a ReAct agent and an MCP server in one app sharing one note index; 160 tests, CI passing. On small fictional held-out sets, the right chunk ranked first for 9 of 12 questions (top 3 for all 12) and the rule-based agent chose the right tool and input for 9 of 10.",
      featured: false,
    },
    {
      title: "Ransomware Detection & Prevention System (student project)",
      stack: [],
      github: "https://github.com/Kavya99720/Ransomeware-detection-and-prevention-system",
      description: "Student project on detecting and preventing ransomware.",
      featured: false,
    },
  ],
  education: [
    {
      degree: "B.E. Computer Science & Engineering",
      institution: "Vemana Institute of Technology, Bengaluru (VTU)",
      dates: "2022 – 2026",
      score: "CGPA 8.32",
    },
    {
      degree: "Pre-University (PCMB)",
      institution: "SVVN PU College, Neraluru",
      dates: "2021 – 2022",
      score: "84.8%",
    },
    {
      degree: "SSLC",
      institution: "New Macaulay English School",
      dates: "2019 – 2020",
      score: "92%",
    },
  ],
  certifications: [
    {
      issuer: "Anthropic",
      items: [
        {
          name: "Claude Code 101",
          date: "Sep 2026",
          verify: "https://academy.claude.com/verify/bcf965871b0ebc2d62e238963de5b7aa",
        },
        {
          name: "Claude Code in Action",
          date: "Sep 2026",
          verify: "https://academy.claude.com/verify/41f9433c5e0ace94cb7a5343d066e023",
        },
        {
          name: "Introduction to Model Context Protocol",
          date: "Sep 2026",
          verify: "https://academy.claude.com/verify/68f086d5e992ce26c0473043ac22c27a",
        },
        {
          name: "Model Context Protocol: Advanced Topics",
          date: "Sep 2026",
          verify: "https://academy.claude.com/verify/142d3e2580e2503fa4512539e5b05afc",
        },
        {
          name: "Introduction to Claude Cowork",
          date: "Sep 2026",
          verify: "https://verify.skilljar.com/c/dnpix8neukw4",
        },
        {
          name: "Claude 101",
          date: "Sep 2026",
          verify: "https://verify.skilljar.com/c/xxqr32epjr2c",
        },
        {
          name: "Building with the Claude API",
          date: "Jul 2026",
          verify: "https://verify.skilljar.com/c/7jkttsc5a6hf",
        },
      ],
    },
    {
      issuer: "NPTEL",
      items: [
        { name: "Artificial Intelligence: Concepts and Techniques", date: "Oct 2025" },
        { name: "Cloud Computing, Blockchain and its Applications" },
      ],
    },
    {
      issuer: "Infosys Springboard",
      items: [{ name: "Python Basics" }, { name: "Java Essentials" }],
    },
    {
      issuer: "Salesforce Trailhead",
      items: [
        { name: "Agentblazer Champion 2026" },
        { name: "17,625+ points, 51+ badges" },
      ],
    },
  ],
  contact: {
    email: "kavyashreecv2@gmail.com",
    linkedin: "https://linkedin.com/in/kavyashree-cv-ai",
    github: "https://github.com/Kavya99720",
  },
  resumeUrl: "/Kavyashree_CV_Resume_Public.pdf",
};
