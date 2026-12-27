"use client";

import { useEffect, useRef, useState } from "react";
import Social from "@/components/Social";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaCertificate,
  FaTrophy,
  FaGithub,
  FaPython,
  FaJava,
  FaReact,
  FaGit,
  FaDocker,
  FaAws,
  FaLinux,
  FaFigma,
  FaArrowDown,
} from "react-icons/fa";
import {
  SiPytorch,
  SiOpencv,
  SiScikitlearn,
  SiFastapi,
  SiFlask,
  SiSpringboot,
  SiNextdotjs,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiJavascript,
  SiCplusplus,
  SiGooglecloud,
} from "react-icons/si";
import { BsArrowUpRight } from "react-icons/bs";
import Link from "next/link";

/* ───────────────────────── DATA ───────────────────────── */

const skills = {
  languages: [
    { icon: <FaPython />, name: "Python" },
    { icon: <FaJava />, name: "Java" },
    { icon: <SiJavascript />, name: "JavaScript" },
    { icon: <SiCplusplus />, name: "C++" },
  ],
  aiml: [
    { icon: <SiPytorch />, name: "PyTorch" },
    { icon: <SiScikitlearn />, name: "Scikit-learn" },
    { icon: <SiOpencv />, name: "OpenCV" },
    { icon: <span className="text-lg font-bold">T</span>, name: "Tesseract" },
    { icon: <span className="text-lg font-bold">L</span>, name: "Librosa" },
    { icon: <span className="text-sm font-bold">NLP</span>, name: "NLP" },
  ],
  webFrameworks: [
    { icon: <SiFastapi />, name: "FastAPI" },
    { icon: <SiFlask />, name: "Flask" },
    { icon: <SiSpringboot />, name: "Spring Boot" },
    { icon: <FaReact />, name: "React.js" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  ],
  tools: [
    { icon: <FaGit />, name: "Git" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <FaDocker />, name: "Docker" },
    { icon: <SiPostman />, name: "Postman" },
    { icon: <FaLinux />, name: "Linux" },
    { icon: <FaFigma />, name: "Figma" },
    { icon: <FaAws />, name: "AWS" },
    { icon: <SiGooglecloud />, name: "GCP" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
  ],
};

const allSkillNames = [
  ...skills.languages.map((s) => s.name),
  ...skills.aiml.map((s) => s.name),
  ...skills.webFrameworks.map((s) => s.name),
  ...skills.tools.map((s) => s.name),
];

const featuredHeroStack = [
  { icon: <SiPytorch />, name: "PyTorch" },
  { icon: <FaPython />, name: "Python" },
  { icon: <SiNextdotjs />, name: "Next.js" },
  { icon: <SiFastapi />, name: "FastAPI" },
  { icon: <FaDocker />, name: "Docker" },
  { icon: <FaAws />, name: "AWS" },
];

const projects = [
  {
    num: "01",
    title: "BharatGov AI - Intelligent Job Portal",
    description:
      "AI-powered multilingual government recruitment platform with LLM-based Q&A, smart eligibility checking, and document intelligence. Built production-ready RAG pipeline with 10K+ embeddings.",
    stack: ["FastAPI", "LangChain", "Groq LLM", "React", "ChromaDB", "Tesseract OCR"],
    github: "https://github.com/tusharpawar1217/Sarkari-Bharti-Mitra",
    live: null,
    metrics: ["98%+ RAG accuracy", "3-language support", "48 test cases (A-rated security)"],
    detailedInfo: {
      tagline: "🚀 Intelligent Government Job Portal",
      overview: "BharatGov AI (Sarkari Bharti Mitra) revolutionizes how Indian citizens discover, understand, and apply for government jobs using advanced NLP, LLMs, and machine learning.",
      keyFeatures: [
        {
          title: "Intelligent Document Processing 🤖",
          items: [
            "PDF extraction & OCR for digital and scanned notifications",
            "Multi-language support: English, Hindi, Marathi",
            "Automatic table & section parsing (vacancies, age limits, qualifications)",
            "AI-powered confidence scoring and validation"
          ]
        },
        {
          title: "LLM-Powered Chat Interface 💬",
          items: [
            "RAG (Retrieval-Augmented Generation) using LangChain + Groq LLM",
            "Multilingual Q&A with citation system (source page references)",
            "Abstention logic prevents hallucinations",
            "Context-aware responses in Hindi/Marathi/English"
          ]
        },
        {
          title: "Smart Eligibility Checking ✅",
          items: [
            "Rule-based + ML validation for age, qualification, category",
            "Private document vault (upload once, validate forever)",
            "Missing document detection with readiness score (0-100%)",
            "Real-time application completeness tracking"
          ]
        },
        {
          title: "Job Recommendations & Radar 🎯",
          items: [
            "ML-based profile matching (0-100% job fit scoring)",
            "Backup career pathways based on qualifications",
            "Side-by-side exam comparison analysis",
            "Calendar integration (.ics export for deadlines)"
          ]
        },
        {
          title: "Exam Preparation Tools 📚",
          items: [
            "AI-powered quiz generation from uploaded PDFs",
            "Multilingual MCQs (English, Hindi, Marathi)",
            "Category-based filtering (subject-wise practice)",
            "Guest access with 3 free questions"
          ]
        }
      ],
      techStack: {
        backend: ["FastAPI", "SQLAlchemy", "Alembic", "SQLite/PostgreSQL"],
        ai: ["LangChain", "Groq API (Mixtral-8x7B)", "Sentence Transformers", "ChromaDB", "Faiss"],
        nlp: ["spaCy", "langdetect", "pytesseract", "PyMuPDF", "pdfplumber", "camelot-py"],
        frontend: ["React 18", "TypeScript", "Vite", "TailwindCSS", "Axios", "React Query"],
        devops: ["Uvicorn", "Git", "GitHub", "pytest (48 test cases)"]
      },
      achievements: [
        "Advanced RAG Pipeline: Semantic chunking, 118-language embeddings, hybrid search",
        "Intelligent Extraction: Handles digital + scanned PDFs with OCR, auto language detection",
        "Production Security: JWT auth, bcrypt, SQL injection prevention, XSS protection (A-rated)",
        "48 Test Cases: 85%+ coverage (unit, integration, security tests)",
        "⚡ < 200ms API response, < 2s LLM inference, 95%+ eligibility accuracy"
      ],
      impact: {
        problem: "Manual reading of 50+ page PDFs, language barriers, missed deadlines",
        solution: "AI-powered instant answers, multilingual support, deadline alerts",
        value: ["10x faster job discovery", "3 languages", "90%+ eligibility accuracy", "Free for citizens"]
      },
      metrics: {
        performance: "< 200ms API response, < 2s LLM inference",
        scale: "10K+ embeddings, 100+ notifications processed",
        accuracy: "95%+ eligibility checking, 92%+ RAG citation accuracy"
      }
    }
  },
  {
    num: "02",
    title: "DOT Digital Certificate Platform",
    description:
      "Production certificate-management system for SPPU's Department of Technology built with Next.js 14, TypeScript, and MongoDB Atlas. Automated credential generation, distribution, and public verification end-to-end.",
    stack: ["Next.js 14", "TypeScript", "MongoDB", "Supabase", "pdf-lib"],
    github: "https://github.com/tusharpawar1217",
    live: "https://credential-system-two.vercel.app/",
    metrics: ["400+ verified certificates issued", "Sub-500ms PDF generation", "JWT session auth"],
  },
  {
    num: "03",
    title: "BeautyBloom Studio E-Commerce",
    description:
      "Full-stack e-commerce platform implementing Domain-Driven Design with Spring Boot and React TypeScript. Architected 40+ RESTful API endpoints for catalog, cart, and order management.",
    stack: ["Spring Boot", "React", "TypeScript", "MySQL", "Stripe"],
    github: "https://github.com/tusharpawar1217",
    live: null,
    metrics: ["40+ REST API endpoints", "Handles 1000+ concurrent users", "Firebase OAuth"],
  },
  {
    num: "04",
    title: "Artsoll — Art E-Commerce UI/UX",
    description:
      "Designed intuitive art marketplace connecting artists with collectors through minimalist interface. Implemented distraction-free gallery grids and interactive artwork previews.",
    stack: ["Figma", "Adobe CC", "UI/UX Design", "Prototyping"],
    github: null,
    live: "https://www.behance.net/gallery/156272515/Artsoll-Website",
    metrics: ["40% increase in engagement", "65% checkout completion", "A/B tested 500+ users"],
  },
  {
    num: "05",
    title: "OCR Document Intelligence System",
    description:
      "End-to-end OCR pipeline with advanced image preprocessing using OpenCV. Achieved 25% improvement in text extraction accuracy on degraded documents with sub-100ms latency.",
    stack: ["FastAPI", "Tesseract", "OpenCV", "React", "PostgreSQL"],
    github: "https://github.com/tusharpawar1217",
    live: null,
    metrics: ["25% accuracy improvement", "Sub-100ms processing", "10K+ docs/day"],
  },
  {
    num: "06",
    title: "Audio Deepfake Detection (SwarParikshak)",
    description:
      "CNN-BiLSTM-Attention architecture fusing LFCC and Mel-spectrogram features for multilingual audio deepfake detection. 0.91% EER and 98.77% validation accuracy.",
    stack: ["PyTorch", "Librosa", "Whisper", "Python"],
    github: "https://github.com/tusharpawar1217",
    live: null,
    metrics: ["0.91% Equal Error Rate", "98.77% accuracy", "34,700+ audio samples"],
  },
  {
    num: "07",
    title: "AI-Powered Interview Platform",
    description:
      "AI recruitment platform with LLM-based semantic answer scoring and emotion detection for automated HR and technical interviews. Resume-parsing ATS pipeline with WebSocket live feedback.",
    stack: ["NLP", "FastAPI", "React", "WebSockets", "SQL"],
    github: "https://github.com/tusharpawar1217",
    live: null,
    metrics: ["LLM semantic scoring", "Real-time WebSocket feedback", "Resume parsing ATS"],
  },
];

const experience = [
  {
    role: "OCR Research Intern",
    company: "Research Project",
    duration: "2024",
    description:
      "Led the research and development of an intelligent OCR system for extracting text from CIV boards and multilingual documents. Evaluated and integrated multiple state-of-the-art OCR engines, then architected a complete end-to-end pipeline that handles everything from image upload to final translated output.",
    responsibilities: [
      "Researched and compared 7 leading OCR engines (Tesseract, EasyOCR, PaddleOCR, Surya OCR, Chandra OCR, GOT-OCR2.0, DeepSeek-OCR) to identify the best fit for different document types and languages",
      "Designed and built a complete data pipeline: user uploads image → interactive cropping tool → image preprocessing (denoising, CLAHE, thresholding) → OCR extraction → manual correction interface → translation to 15+ languages",
      "Implemented smart language detection using pytesseract OSD that automatically identifies Hindi, English, and other Indian scripts, eliminating manual language selection",
      "Solved complex technical challenges including Python version conflicts by architecting a subprocess system that runs PaddleOCR in an isolated Python 3.10 environment with proper UTF-8 encoding",
      "Created an intuitive Streamlit interface where users can crop specific text regions, preview preprocessing effects in real-time, compare OCR results, correct extracted text, and export translations",
      "Identified Chandra OCR as the best-performing model among all evaluated engines, particularly excelling at structured document extraction, while PaddleOCR proved most reliable for complex Hindi text",
    ],
    stack: ["Python", "OpenCV", "Tesseract", "PyTorch", "Streamlit", "SQLite", "Deep Translator"],
    achievements: [
      "Production-ready system with multiple OCR engine integrations for CPU and GPU environments",
      "Automatic language detection for Indian languages with high accuracy",
      "Complete Unicode support for Devanagari and Indic scripts with zero encoding errors",
      "End-to-end pipeline from upload to final translated output with database storage",
    ],
  },
];

const education = [
  {
    degree: "M.Tech in Computer & Information Technology",
    institution: "Department Of Technology, SPPU, Pune",
    duration: "June 2026",
    result: "CGPA: 9.36 (Academic Topper)",
    icon: <FaGraduationCap />,
  },
  {
    degree: "B.E. in Information Technology",
    institution: "Dr. D Y Patil College Of Engineering, SPPU, Pune",
    duration: "June 2024",
    result: "CGPA: 8.44",
    icon: <FaGraduationCap />,
  },
];

const certifications = [
  {
    title: "DevOps Engineering",
    details: "AWS, Docker, Kubernetes, Jenkins, Terraform",
    date: "TuteDude",
  },
  {
    title: "Java Full Stack Development",
    details: "Java, Spring Boot, Hibernate, HTML/CSS/JS, MySQL",
    date: "Oct 2024",
  },
  {
    title: "Google UX Design Specialization",
    details: "Wireframing, Prototyping, UX Research",
    date: "Nov 2022",
  },
];

const achievements = [
  {
    title: "Student Coordinator",
    description:
      "Organized campus hackathons and technical events, handling planning and logistics for 200+ participants.",
  },
  {
    title: "Academic Lead",
    description:
      "Led project teams for core assignments, managed task distribution and delivered high-quality work by deadlines.",
  },
];

/* ────────────────── SECTION COMPONENTS ────────────────── */

/* ═══ 1. HERO ═══ */
const HeroSection = () => {
  const heroRef = useRef(null);
  const desktopPhotoRef = useRef(null);
  const mobilePhotoRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let scrollOffset = 0;
    let rafId = null;

    const updateTransform = () => {
      // Subtle 2-3% opposite parallax from mouse + scroll
      const tx = -mouseX * 18;
      const ty = -mouseY * 14 - scrollOffset * 18;
      [desktopPhotoRef.current, mobilePhotoRef.current].forEach((el) => {
        if (el) {
          el.style.setProperty("--px", `${tx.toFixed(2)}px`);
          el.style.setProperty("--py", `${ty.toFixed(2)}px`);
        }
      });
      rafId = null;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateTransform);
      }
    };

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      scheduleUpdate();
    };

    const handleScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      scrollOffset = progress;
      scheduleUpdate();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden min-h-[calc(100vh-68px)] pt-8 md:pt-12 pb-0 flex flex-col justify-between border-b border-white/[0.08]"
    >
      {/* Framer architectural blueprint gridlines */}
      <div
        aria-hidden="true"
        className="framer-grid-bg absolute inset-0 pointer-events-none z-0"
      />

      {/* Warm Framer studio spotlight behind hero right & portrait */}
      <div
        aria-hidden="true"
        className="ambient-glow top-10 left-1/2 -translate-x-1/2 w-[620px] h-[340px] bg-[#ff5500] opacity-[0.12]"
      />
      <div
        aria-hidden="true"
        className="ambient-glow bottom-0 right-8 lg:right-24 w-[420px] h-[420px] bg-[#ff7729] opacity-[0.16]"
      />

      <div className="container mx-auto px-4 md:px-6 relative z-20 flex-1 flex flex-col justify-between">
        {/* Main Hero Content Grid */}
        <div className="relative flex-1 flex flex-col lg:flex-row lg:items-center pt-2 pb-4 lg:pb-6">
          {/* Left Half: Text, Badge, CTAs */}
          <div className="w-full lg:w-[62%] xl:w-[60%] text-left relative z-20">
            {/* Framer Announcement Pill */}
            <div className="inline-flex items-center gap-2.5 mb-5 hero-stagger-3">
              <div className="status-badge">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse-green" />
                <span>Open to Work • AI/ML &amp; Full-Stack</span>
                <span className="text-[var(--accent-hover)] font-mono text-xs">Pune</span>
              </div>
            </div>

            {/* Two-Tone Hero Headline */}
            <h1 className="hero-headline mb-4">
              <span className="block text-white hero-line-1">
                Hi, I&apos;m Tushar Pawar
              </span>
              <span className="block bg-gradient-to-r from-[#ff9933] via-[#ff6a1a] to-[#ff5500] bg-clip-text text-transparent hero-line-2">
                ML Engineer &amp; Data Scientist
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm md:text-base text-[var(--muted)] max-w-xl mb-6 leading-relaxed hero-stagger-3">
              Building intelligent systems,{" "}
              <span className="text-white font-medium">
                data pipelines, and full-stack applications
              </span>{" "}
              with precision, innovation and impact.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-5 hero-stagger-4">
              <a href="#contact" className="pill-btn pill-btn-orange py-2.5 px-6 text-sm">
                Hire Me <BsArrowUpRight className="text-sm" />
              </a>
              <a href="#about" className="pill-btn pill-btn-outline py-2.5 px-6 text-sm">
                Explore <FaArrowDown className="text-xs" />
              </a>
            </div>

            {/* Social Icons */}
            <div className="hero-stagger-4">
              <Social />
            </div>
          </div>

          {/* Right Half (Mobile/Tablet inline fallback) */}
          <div className="mt-8 lg:mt-0 lg:hidden flex justify-center relative z-10">
            <div className="hero-image-enter">
              <div ref={mobilePhotoRef} className="hero-parallax-img relative w-[270px] sm:w-[330px]">
                <img
                  src="/photo.png"
                  alt="Tushar Pawar portrait cutout"
                  className="w-full h-auto object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.9)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tech Stack Row */}
        <div className="relative z-20 pb-5 pt-2 lg:w-[62%]">
          <p className="text-[11px] font-mono font-medium uppercase tracking-[0.18em] text-[var(--muted)] mb-2.5">
            Core Stack &amp; Platforms:
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            {featuredHeroStack.map((item, idx) => (
              <div key={item.name} className="flex items-center gap-4 sm:gap-5 group">
                <div 
                  className="flex items-center gap-2 text-white/90 hover:text-[var(--accent-hover)] transition-all duration-300 cursor-pointer"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <span className="text-base sm:text-lg text-white group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 inline-block">
                    {item.icon}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold tracking-tight group-hover:text-[var(--accent-hover)]">
                    {item.name}
                  </span>
                </div>
                {idx < featuredHeroStack.length - 1 && (
                  <div className="stack-divider" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle upper-right Framer-style spec badge */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center gap-2 absolute top-6 right-10 xl:right-14 z-20 px-3 py-1.5 rounded-full border border-white/10 bg-[#111114]/45 backdrop-blur-md pointer-events-none select-none"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
        <span className="text-[11px] font-mono tracking-wider text-white/80 uppercase">
          9.36 CGPA • M.Tech
        </span>
      </div>

      {/* Desktop Cutout Photo Anchored Bottom-Right inside subtle Framer spotlight */}
      <div className="hidden lg:flex items-end justify-end absolute bottom-0 right-2 xl:right-10 h-[72vh] max-h-[540px] min-h-[380px] z-10 pointer-events-none select-none">
        {/* Orange rim spotlight halo behind cutout portrait */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 bottom-4 top-10 rounded-full bg-[radial-gradient(circle,rgba(255,85,0,0.34)_0%,rgba(255,140,36,0.12)_48%,transparent_72%)] blur-2xl"
        />
        <div className="hero-image-enter h-full">
          <div
            ref={desktopPhotoRef}
            className="hero-parallax-img relative h-full"
          >
            <img
              src="/photo.png"
              alt="Tushar Pawar portrait cutout"
              className="h-full w-auto object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══ 2. ABOUT ═══ */
const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <p className="section-label scroll-reveal">{"// ABOUT ME"}</p>

        <h2 className="section-heading mb-14 scroll-reveal">
          BUILDING <span className="accent">SOLUTIONS,</span>
          <br />
          SOLVING PROBLEMS WITH DATA.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {/* About Text — spans 2 cols */}
          <div className="bento-card md:col-span-2 xl:col-span-2 scroll-reveal">
            <p className="text-[var(--muted)] leading-[1.85] text-[0.98rem] mb-4">
              I&apos;m a passionate <span className="text-white font-medium">M.Tech candidate</span> specializing in Deep
              Learning and applied ML. With hands-on experience in building and evaluating
              CNN-BiLSTM-Attention architectures, I thrive on solving complex problems with data-driven approaches.
            </p>
            <p className="text-[var(--muted)] leading-[1.85] text-[0.98rem]">
              Proficient in <span className="text-white font-medium">Python, PyTorch, SQL</span>, and building end-to-end ML
              pipelines from data preprocessing through model evaluation. Currently seeking{" "}
              <span className="text-[var(--accent-hover)] font-medium">
                Machine Learning Engineer, Data Scientist, or Data Engineer
              </span>{" "}
              roles.
            </p>
          </div>

          {/* Education Card */}
          <div className="bento-card scroll-reveal group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[rgba(255,85,0,0.14)] border border-[rgba(255,85,0,0.3)] flex items-center justify-center text-[var(--accent-hover)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[rgba(255,85,0,0.25)] group-hover:shadow-[0_0_20px_rgba(255,85,0,0.4)]">
                <FaGraduationCap />
              </div>
              <h3 className="font-bold text-lg text-white group-hover:text-[var(--accent-hover)] transition-colors">Education</h3>
            </div>
            <div className="space-y-5">
              {education.map((edu, i) => (
                <div key={i} className="border-l-2 border-[var(--accent)] pl-4 hover:border-l-4 transition-all duration-300 hover:pl-3">
                  <p className="text-white font-medium text-sm">{edu.degree}</p>
                  <p className="text-[var(--muted)] text-xs mt-1">{edu.institution}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <span className="text-[var(--accent-hover)] text-xs font-mono font-medium">
                      {edu.duration}
                    </span>
                    <span className="text-white/85 text-xs">{edu.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Row */}
          {[
            { num: "07", label: "Production Systems\nShipped" },
            { num: "9.36", label: "M.Tech CGPA\nAcademic Topper" },
            { num: "03", label: "Professional\nCertifications" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bento-card flex flex-col justify-center items-center text-center py-8 scroll-reveal"
            >
              <div className="stat-number">{stat.num}</div>
              <div className="stat-label whitespace-pre-line">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══ 3. SKILLS ═══ */
const SkillsSection = () => {
  const categories = [
    { title: "Languages", items: skills.languages },
    { title: "AI / ML", items: skills.aiml },
    { title: "Web & Frameworks", items: skills.webFrameworks },
    { title: "Tools & Cloud", items: skills.tools },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <p className="section-label scroll-reveal">{"// TECH STACK"}</p>

        <h2 className="section-heading mb-6 scroll-reveal">
          TOOLS OF THE <span className="accent">TRADE.</span>
        </h2>

        {/* Marquee */}
        <div className="overflow-hidden mb-14 -mx-4 md:-mx-8 scroll-reveal">
          <div className="marquee-track">
            {[...allSkillNames, ...allSkillNames].map((name, i) => (
              <span key={i} className="marquee-item">
                {name}
                <span className="text-[rgba(255,85,0,0.45)] mx-4">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categories.map((cat, catIdx) => (
            <div key={catIdx} className="bento-card scroll-reveal group">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></span>
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((skill, i) => (
                  <div 
                    key={i} 
                    className="tech-tag group/skill"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <span className="text-base text-white/90 group-hover/skill:text-[var(--accent-hover)] transition-all duration-300 group-hover/skill:scale-125 inline-block">
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══ 4. PROJECTS ═══ */
const ProjectsSection = () => {
  const [expandedProject, setExpandedProject] = useState(null);

  const toggleProject = (index) => {
    setExpandedProject(expandedProject === index ? null : index);
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <p className="section-label scroll-reveal">{"// SELECTED WORK"}</p>

        <h2 className="section-heading mb-14 scroll-reveal">
          PROJECTS THAT
          <br />
          <span className="accent">MAKE AN IMPACT.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`project-card scroll-reveal ${
                expandedProject === index && project.detailedInfo ? "md:col-span-2" : ""
              }`}
            >
              <div className="project-num">/{project.num}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              {/* Stack Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map((tech, i) => (
                  <span key={i} className="tech-tag text-xs">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Metrics */}
              <div className="space-y-2 mb-5">
                {project.metrics.map((metric, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[var(--muted)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>

              {/* Expandable Detailed Info */}
              {expandedProject === index && project.detailedInfo && (
                <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-6 animate-fadeIn">
                  {/* Tagline */}
                  <div>
                    <h4 className="text-[var(--accent-hover)] font-bold text-lg mb-2">
                      {project.detailedInfo.tagline}
                    </h4>
                    <p className="text-[var(--muted)] text-sm leading-relaxed">
                      {project.detailedInfo.overview}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div>
                    <h5 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
                      🎯 Key Features
                    </h5>
                    <div className="space-y-4">
                      {project.detailedInfo.keyFeatures.map((feature, i) => (
                        <div key={i} className="bg-white/[0.03] p-4 border border-white/[0.06]">
                          <h6 className="text-white text-sm font-semibold mb-2">
                            {feature.title}
                          </h6>
                          <ul className="space-y-1.5">
                            {feature.items.map((item, j) => (
                              <li
                                key={j}
                                className="flex items-start gap-2 text-[var(--muted)] text-xs"
                              >
                                <span className="text-[var(--accent)] mt-1">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Breakdown */}
                  <div>
                    <h5 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
                      🛠️ Tech Stack
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {Object.entries(project.detailedInfo.techStack).map(([category, techs]) => (
                        <div key={category} className="bg-white/[0.03] p-3 border border-white/[0.06]">
                          <p className="text-[var(--accent-hover)] text-xs font-mono uppercase mb-2">
                            {category}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {techs.map((tech, i) => (
                              <span
                                key={i}
                                className="text-[10px] px-2 py-1 bg-white/[0.05] text-white/90 border border-white/[0.08]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h5 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
                      🏆 Technical Achievements
                    </h5>
                    <div className="space-y-2">
                      {project.detailedInfo.achievements.map((achievement, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-[var(--muted)] text-xs"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Business Impact */}
                  <div className="bg-[rgba(255,85,0,0.08)] p-4 border border-[rgba(255,85,0,0.3)]">
                    <h5 className="text-[var(--accent-hover)] text-sm font-bold uppercase tracking-wider mb-3">
                      💡 Business Impact
                    </h5>
                    <div className="space-y-3">
                      <div>
                        <p className="text-white/80 text-xs font-semibold mb-1">Problem:</p>
                        <p className="text-[var(--muted)] text-xs">{project.detailedInfo.impact.problem}</p>
                      </div>
                      <div>
                        <p className="text-white/80 text-xs font-semibold mb-1">Solution:</p>
                        <p className="text-[var(--muted)] text-xs">{project.detailedInfo.impact.solution}</p>
                      </div>
                      <div>
                        <p className="text-white/80 text-xs font-semibold mb-2">Value Delivered:</p>
                        <div className="flex flex-wrap gap-2">
                          {project.detailedInfo.impact.value.map((v, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 bg-[var(--accent)] text-white text-[10px] font-semibold"
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div>
                    <h5 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
                      📊 Performance Metrics
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {Object.entries(project.detailedInfo.metrics).map(([key, value]) => (
                        <div key={key} className="bg-white/[0.03] p-3 border border-white/[0.06] text-center">
                          <p className="text-[var(--accent)] text-xs font-mono uppercase mb-1">
                            {key}
                          </p>
                          <p className="text-white/90 text-[10px] leading-relaxed">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Links & Read More */}
              <div className="flex gap-3 mt-auto pt-4 border-t border-white/[0.08]">
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-[rgba(255,85,0,0.16)] border border-white/[0.12] hover:border-[var(--accent)] transition-all duration-300 text-white text-xs font-medium"
                  >
                    <FaGithub className="text-sm" />
                    <span>GitHub</span>
                  </Link>
                )}
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn pill-btn-orange py-2 px-4 text-xs"
                  >
                    <BsArrowUpRight className="text-sm" />
                    <span>Live</span>
                  </Link>
                )}
                {project.detailedInfo && (
                  <button
                    onClick={() => toggleProject(index)}
                    className="ml-auto flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-[rgba(255,85,0,0.16)] border border-white/[0.12] hover:border-[var(--accent)] transition-all duration-300 text-white text-xs font-medium"
                  >
                    <span>{expandedProject === index ? "Show Less" : "Read More"}</span>
                    <BsArrowUpRight
                      className={`text-sm transition-transform duration-300 ${
                        expandedProject === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══ 5. EXPERIENCE ═══ */
const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <p className="section-label scroll-reveal">{"// EXPERIENCE"}</p>

        <h2 className="section-heading mb-14 scroll-reveal">
          WHERE I&apos;VE <span className="accent">WORKED.</span>
        </h2>

        <div className="space-y-5">
          {experience.map((exp, index) => (
            <div key={index} className="bento-card scroll-reveal">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-bold text-xl text-white mb-1">{exp.role}</h3>
                  <p className="text-[var(--accent-hover)] text-sm font-medium">{exp.company}</p>
                </div>
                <div className="status-badge w-fit">
                  <div className="w-2 h-2 bg-[var(--accent)] rounded-full" />
                  <span className="text-xs font-mono text-white">{exp.duration}</span>
                </div>
              </div>

              <p className="text-[var(--muted)] text-sm leading-relaxed mb-6">{exp.description}</p>

              {/* Key Responsibilities */}
              <div className="mb-6">
                <h4 className="text-white/85 text-xs uppercase tracking-wider font-mono mb-3">
                  Key Responsibilities
                </h4>
                <ul className="space-y-2">
                  {exp.responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[var(--muted)] text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-white/85 text-xs uppercase tracking-wider font-mono mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((tech, i) => (
                    <span key={i} className="tech-tag text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Achievements */}
              <div className="pt-6 border-t border-white/[0.08]">
                <h4 className="text-white/85 text-xs uppercase tracking-wider font-mono mb-3">
                  Key Achievements
                </h4>
                <div className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-[var(--muted)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══ 6. AWARDS & CERTIFICATIONS ═══ */
const AwardsSection = () => {
  return (
    <section id="awards" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <p className="section-label scroll-reveal">{"// RECOGNITION"}</p>

        <h2 className="section-heading mb-14 scroll-reveal">
          WINS WORTH <span className="accent">FRAMING.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Achievements */}
          <div className="bento-card scroll-reveal group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[rgba(255,85,0,0.14)] border border-[rgba(255,85,0,0.3)] flex items-center justify-center text-[var(--accent-hover)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[rgba(255,85,0,0.25)] group-hover:shadow-[0_0_20px_rgba(255,85,0,0.4)]">
                <FaTrophy />
              </div>
              <h3 className="font-bold text-lg text-white group-hover:text-[var(--accent-hover)] transition-colors">Achievements</h3>
            </div>
            <div className="space-y-5">
              {achievements.map((item, i) => (
                <div key={i} className="border-l-2 border-[var(--accent)] pl-4 hover:border-l-4 transition-all duration-300 hover:pl-3">
                  <p className="text-white font-medium text-sm">{item.title}</p>
                  <p className="text-[var(--muted)] text-xs mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="bento-card scroll-reveal group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[rgba(255,85,0,0.14)] border border-[rgba(255,85,0,0.3)] flex items-center justify-center text-[var(--accent-hover)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[rgba(255,85,0,0.25)] group-hover:shadow-[0_0_20px_rgba(255,85,0,0.4)]">
                <FaCertificate />
              </div>
              <h3 className="font-bold text-lg text-white group-hover:text-[var(--accent-hover)] transition-colors">Certifications</h3>
            </div>
            <div className="space-y-5">
              {certifications.map((cert, i) => (
                <div key={i} className="border-l-2 border-[var(--accent)] pl-4 hover:border-l-4 transition-all duration-300 hover:pl-3">
                  <p className="text-white font-medium text-sm">{cert.title}</p>
                  <p className="text-[var(--muted)] text-xs mt-1">{cert.details}</p>
                  <span className="text-[var(--accent-hover)] text-xs font-mono mt-2 inline-block">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══ 7. FOOTER ═══ */
const FooterSection = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden py-20 px-4 md:px-8 border-t border-white/[0.08] bg-[#030304]"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Get in Touch */}
          <div>
            <h3 className="font-bold text-lg text-white mb-4">
              Get in Touch<span className="text-[var(--accent)]">.</span>
            </h3>
            <div className="space-y-3">
              <a
                href="tel:+918485833673"
                className="flex items-center gap-2.5 text-[var(--muted)] hover:text-[var(--accent-hover)] transition-colors text-sm"
              >
                <FaPhoneAlt className="text-xs text-[var(--accent)]" />
                <span>+91 84858 33673</span>
              </a>
              <a
                href="mailto:pawartushar8485@gmail.com"
                className="flex items-center gap-2.5 text-[var(--muted)] hover:text-[var(--accent-hover)] transition-colors text-sm"
              >
                <FaEnvelope className="text-xs text-[var(--accent)]" />
                <span>pawartushar8485@gmail.com</span>
              </a>
              <div className="flex items-center gap-2.5 text-[var(--muted)] text-sm">
                <FaMapMarkerAlt className="text-xs text-[var(--accent)]" />
                <span>Pune, Maharashtra - 411007</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg text-white mb-4">
              Quick Links<span className="text-[var(--accent)]">.</span>
            </h3>
            <div className="space-y-2">
              <a
                href="#about"
                className="block text-[var(--muted)] hover:text-[var(--accent-hover)] transition-colors text-sm"
              >
                About
              </a>
              <a
                href="#skills"
                className="block text-[var(--muted)] hover:text-[var(--accent-hover)] transition-colors text-sm"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="block text-[var(--muted)] hover:text-[var(--accent-hover)] transition-colors text-sm"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="block text-[var(--muted)] hover:text-[var(--accent-hover)] transition-colors text-sm"
              >
                Experience
              </a>
              <a
                href="#awards"
                className="block text-[var(--muted)] hover:text-[var(--accent-hover)] transition-colors text-sm"
              >
                Awards
              </a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold text-lg text-white mb-4">
              Connect<span className="text-[var(--accent)]">.</span>
            </h3>
            <Social />
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-bold text-xl text-white">
            Tushar Pawar<span className="text-[var(--accent)]">.</span>
          </p>
          <p className="text-[var(--muted)] text-xs">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

/* ════════════════ PAGE ════════════════ */
export default function Home() {
  // Bento card 3D tilt + mouse spotlight effect
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (motionQuery.matches || !pointerQuery.matches) return;

    const cards = Array.from(document.querySelectorAll(".bento-card"));
    const cleanups = [];

    cards.forEach((card) => {
      const handleMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        const rotateY = ((x / rect.width) - 0.5) * 6;
        const rotateX = -((y / rect.height) - 0.5) * 6;
        card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      };

      const handleLeave = () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      };

      card.addEventListener("mousemove", handleMove);
      card.addEventListener("mouseleave", handleLeave);
      cleanups.push(() => {
        card.removeEventListener("mousemove", handleMove);
        card.removeEventListener("mouseleave", handleLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <AwardsSection />
      <FooterSection />
    </>
  );
}
