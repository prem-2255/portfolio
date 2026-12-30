// ═══════════════════════════════════════════════════════════
//  SAARA CONTENT YAHIN HAI — sirf is file ko edit karo.
//  Baaki kisi file ko chhune ki zaroorat nahi.
//
//  ⚠️  EK KAAM BAKI HAI: projects me `code: null` likha hai kyunki
//      mujhe aapke repo ke asli link nahi pata. Har project ka
//      GitHub repo ka URL daal do — recruiters sabse pehle wahi
//      click karte hain. Galat link se accha khaali rakha hai.
// ═══════════════════════════════════════════════════════════

export const profile = {
  name: 'Prem Tiwari',
  role: 'BTech CSE (AI) Student',
  headline: "Hey, I'm Prem — a Full-Stack & Cloud Security Engineer",
  tagline:
    'I build AI-powered, real-time web applications and production-ready cloud systems with React, FastAPI, AWS, and Supabase.',
  available: 'Open for internships & projects',

  // Resume: apni PDF "resume.pdf" naam se `public/` folder me daalo.
  // Button nahi chahiye to -> resume: null,
  resume: 'resume.pdf',
}

export const about = {
  paragraphs: [
    "I'm a Full-Stack and Cloud Security Engineer in the making, pursuing BTech in Computer Science Engineering with an AI specialization. I build AI-powered, real-time applications across React, FastAPI, Supabase, LiveKit, and AWS.",
    'My work includes production security hardening, real-time infrastructure fixes, ATS and WhatsApp integrations, cloud deployment, and CI/CD. I started with a Diploma in Information Technology from Parul University and continue to focus on reliable, secure full-stack systems.',
  ],
  focus: ['Full-Stack Development', 'AWS & Cloud', 'AI Applications', 'Cloud Security'],
}

export const education = [
  {
    degree: 'BTech in CSE (AI)',
    detail: 'Computer Science Engineering — Artificial Intelligence',
    period: 'Expected 2027',
    status: 'Currently Pursuing',
    ongoing: true,
  },
  {
    degree: 'Diploma in Information Technology',
    detail: 'Parul University — Gujarat, India',
    period: 'Completed 2024',
    status: 'Completed',
    ongoing: false,
  },
]

// Levels: Advanced · Proficient · Familiar · Strong · Growing
export const skills = [
  {
    category: 'Programming Languages',
    items: [
      { name: 'Python', level: 'Advanced' },
      { name: 'JavaScript', level: 'Proficient' },
      { name: 'TypeScript', level: 'Proficient' },
      { name: 'SQL', level: 'Proficient' },
    ],
  },
  {
    category: 'Web Development',
    items: [
      { name: 'React', level: 'Proficient' },
      { name: 'Chakra UI', level: 'Proficient' },
      { name: 'HTML', level: 'Proficient' },
      { name: 'CSS', level: 'Proficient' },
      { name: 'Vite', level: 'Proficient' },
    ],
  },
  {
    category: 'Backend & APIs',
    items: [
      { name: 'Node.js', level: 'Proficient' },
      { name: 'Express', level: 'Proficient' },
      { name: 'FastAPI', level: 'Familiar' },
      { name: 'REST APIs', level: 'Proficient' },
      { name: 'Socket.io / WebSockets', level: 'Proficient' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'Prisma ORM', level: 'Proficient' },
      { name: 'PostgreSQL / SQLite', level: 'Proficient' },
      { name: 'Supabase', level: 'Proficient' },
      { name: 'Database Design', level: 'Familiar' },
    ],
  },
  {
    category: 'DevOps & Tools',
    items: [
      { name: 'AWS EC2 / S3', level: 'Proficient' },
      { name: 'Docker & Compose', level: 'Proficient' },
      { name: 'GitHub Actions', level: 'Proficient' },
      { name: 'Vercel / CloudFormation', level: 'Proficient' },
      { name: 'Git & GitHub', level: 'Proficient' },
    ],
  },
  {
    category: 'AI / ML',
    items: [
      { name: 'Google Gemini AI', level: 'Familiar' },
      { name: 'TensorFlow / Keras', level: 'Familiar' },
      { name: 'CNN & Transfer Learning', level: 'Familiar' },
      { name: 'OpenCV', level: 'Familiar' },
    ],
  },
]

// ── PROJECTS ───────────────────────────────────────────────
// Sabse strong project sabse upar rakha hai — recruiters pehla card
// hi dhyaan se dekhte hain.
export const projects = [
  {
    title: 'Netron AI',
    subtitle: 'AI Video Interview & Technical Screening Platform',
    description:
      'A real-time AI interviewing platform with voice, in-browser coding, transcript-cited evaluation, server-side proctoring, and WhatsApp/ATS recruiter workflows. Hardening work covered strict CSP enforcement, AWS IMDSv2, S3 restrictions, secure environment refresh, DAST audits, LiveKit room fixes, and CI/CD reliability.',
    tech: [
      'React',
      'FastAPI',
      'Supabase',
      'LiveKit',
      'AWS',
      'Docker',
      'GitHub Actions',
    ],
    live: null,
    code: null,
    featured: true,
  },
  {
    title: 'AI Study Helper',
    subtitle: 'AI-Powered Learning & Interactive Simulation Platform',
    description:
      'A full-stack AI tutor that combines note and PDF summarization, MCQ quiz generation, YouTube lecture analysis, system failure simulations, visual logic building, and Socratic tutoring. Built with Gemini AI and hardened with JWT authentication, rate limiting, prompt-injection defenses, and magic-byte PDF validation.',
    tech: [
      'React 18',
      'FastAPI',
      'Python',
      'Google Gemini AI',
      'SQLite',
      'JWT Auth',
      'Tailwind CSS',
    ],
    live: null,
    code: null,
    featured: true,
  },
  {
    title: 'RentApp',
    subtitle: 'Full-Stack PropTech & Rental Management Platform',
    description:
      'A real-time property rental and tenancy ecosystem with multi-role access control (tenant, owner, admin), phone OTP authentication, interactive UPI payments, digital lease agreements with e-signatures, QR visitor passes, maintenance ticketing, and live Socket.io messaging.',
    tech: [
      'React 19',
      'TypeScript',
      'Node.js',
      'Express',
      'Prisma ORM',
      'Socket.io',
      'Docker',
    ],
    live: null, // TODO: live demo ka link ho to daalo
    code: null, // TODO: GitHub repo ka link daalo
    featured: true,
  },
  {
    title: 'Skin Cancer Classification System',
    subtitle: 'AI-Powered Computer-Aided Diagnosis',
    description:
      'Deep learning system that classifies skin lesions as benign or malignant using the HAM10000 dermatology dataset. Uses transfer learning with a CNN backbone, image preprocessing and augmentation, class-imbalance handling, and Grad-CAM explainability to show which regions influenced each prediction.',
    tech: [
      'Python',
      'TensorFlow/Keras',
      'OpenCV',
      'Transfer Learning',
      'Grad-CAM',
      'Streamlit',
    ],
    // Ye numbers card pe chhote stats ki tarah dikhte hain
    metrics: [
      { value: '92.4%', label: 'Accuracy' },
      { value: '0.94', label: 'ROC-AUC' },
      { value: '10,015', label: 'Images' },
    ],
    live: null, // TODO: Streamlit app deploy kiya ho to link daalo
    code: null, // TODO: GitHub repo ka link daalo
    featured: true,
  },
  {
    title: 'ScrapBajar',
    subtitle: 'Scrap Collection Platform',
    description:
      'A web platform where users can request scrap pickup from their location, with prices based on current market rates — focused on sustainability and digital convenience.',
    // TODO: isme jo asli stack use kiya tha wo likho (React? Node? Django?)
    tech: ['Python', 'Web Development'],
    live: null,
    code: null, // TODO: GitHub repo ka link daalo
    featured: false,
  },
  {
    title: 'Portfolio Website',
    subtitle: 'Personal Branding',
    description:
      'This portfolio — hand-coded, no page builder. Built with React and Vite, deployed automatically to GitHub Pages through a GitHub Actions workflow.',
    tech: ['React', 'Vite', 'CSS', 'GitHub Actions'],
    live: 'https://prem-2255.github.io/portfolio/',
    code: 'https://github.com/prem-2255/portfolio',
    featured: false,
  },
]

export const socials = {
  email: 'premt8544@gmail.com',
  github: 'https://github.com/prem-2255',
  linkedin: 'https://www.linkedin.com/in/prem-tiwari-84ba85248',
}
