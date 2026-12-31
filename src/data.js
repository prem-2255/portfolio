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
    "I'm studying Computer Science Engineering with a focus on AI and building full-stack applications. I work with React, FastAPI, Supabase, LiveKit, and AWS to create AI-powered apps and real-time features.",
    'I have improved app security, fixed real-time features, connected ATS and WhatsApp tools, and helped ship updates through CI/CD. I began with a Diploma in Information Technology from Parul University and enjoy building useful, secure software.',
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
      'An AI interview platform for live voice and coding interviews, interview reports linked to transcript evidence, and online proctoring. Recruiters can also use WhatsApp and ATS integrations. I improved security and AWS setup, fixed LiveKit room access, and made deployments more reliable.',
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
    subtitle: 'AI Study and Practice Platform',
    description:
      'An AI tutor that summarizes notes and PDFs, creates quizzes, reviews YouTube lectures, and helps students learn through practice activities and questions. Built with Gemini AI, it also includes login security, request limits, prompt-injection checks, and safer PDF uploads.',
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
    subtitle: 'Property Rental and Management Platform',
    description:
      'A rental platform for tenants, property owners, and admins. It includes phone-code sign-in, UPI payments, online lease signing, QR visitor passes, maintenance requests, and live chat.',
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
    subtitle: 'AI Tool for Classifying Skin Lesions',
    description:
      'A deep-learning model that classifies skin lesions as benign or malignant using the HAM10000 image dataset. It uses image preparation and augmentation, transfer learning, and Grad-CAM to highlight the areas that influenced each result.',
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
      'A website where people can request scrap pickup from their location and see prices based on current market rates.',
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
      'My portfolio website, built with React and Vite and automatically published to GitHub Pages using GitHub Actions.',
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
