import type { PortfolioData } from '../types/portfolio.ts';

export const PORTFOLIO_STORAGE_KEY = 'saumy_chaurasia_portfolio_v4';
export const INQUIRIES_STORAGE_KEY = 'saumy_chaurasia_inquiries_v4';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  theme: 'dark',
  profile: {
    wordmark: 'Saumy Chaurasia',
    fullName: 'Saumy Chaurasia',
    roleLine: 'Software Developer',
    location: 'Lucknow, Uttar Pradesh',
    phone: '+91 91616 96706',
    heroHeadline: 'Building practical software from',
    heroAccent: 'idea to code.',
    heroLead:
      'B.Tech CSE student at SRMCEM building full-stack web apps, AI-assisted tools, and offline-first software. Scroll to fly through the work.',
    heroImageUrl: '/assets/aistudio/my_photo_f7e0a16e.jpeg',
    heroImageAlt: 'Portrait of Saumy Chaurasia',
    heroCaption: 'Saumy Chaurasia — Lucknow, Uttar Pradesh',
    email: 'chaurasiasaumy1616@gmail.com',
    availabilityNote:
      'Open to software development internships, hackathon collaborations, and freelance web projects.',
    aboutHeading: 'Technical foundation built across web, backend, and applied AI.',
    aboutBio:
      'I enjoy building software that stays fast, approachable, and useful beyond the demo—from connecting farmers directly with bulk buyers to scanning handwritten prescriptions into structured schedules.',
    education: {
      institution: 'Shri Ramswaroop Memorial College of Engineering and Management (SRMCEM)',
      degree: 'B.Tech in Computer Science & Engineering',
      period: '2025 – 2029',
      currentYear: '',
      coursework: ['Data Structures & Algorithms (DSA)'],
    },
    stats: [
      { value: 'B.Tech', label: 'CSE at SRMCEM (2025–2029)' },
    ],
    skills: [
      {
        number: '01.',
        title: 'Programming Languages',
        description:
          'Core languages used across coursework, problem solving, backend services, and browser applications.',
        items: ['Java', 'Python', 'JavaScript (ES6+)', 'TypeScript'],
      },
      {
        number: '02.',
        title: 'Web Technologies & Frameworks',
        description:
          'Modern full-stack tooling for responsive user interfaces, REST APIs, and server-side application logic.',
        items: [
          'HTML5',
          'CSS3',
          'React.js',
          'Node.js',
          'Express.js',
          'Flask',
          'Tailwind CSS',
          'Bootstrap',
        ],
      },
      {
        number: '03.',
        title: 'Databases & Applied AI',
        description:
          'Relational, document, and offline browser storage paired with practical computer vision tooling.',
        items: ['MongoDB', 'MySQL', 'IndexedDB', 'OpenCV'],
      },
    ],
    experience: [
      {
        id: 'pos-1',
        role: 'Social Media Head',
        company: 'GeeksforGeeks SRMCEM (Tech Club)',
        period: 'Leadership',
        summary:
          'Selected for pro-level video editing. Led social media coverage and event outreach for Srijan Hackathon and Codathon Hackathon.',
      },
      {
        id: 'pos-2',
        role: 'Event & PR Head',
        company: 'Nexus Community (Tech Club, SRMCEM)',
        period: 'Leadership',
        summary:
          'Anchored and managed the flagship debugging competition, Bug Arena, coordinating event execution, promotion, and participant experience.',
      },
      {
        id: 'pos-3',
        role: 'Director',
        company: 'Dracula Club (Dramatic Club, SRMCEM)',
        period: 'Leadership',
        summary:
          'Directing stage productions, coordinating creative teams, and overseeing performance planning across campus events.',
      },
      {
        id: 'pos-4',
        role: 'Campus Ambassador',
        company: 'eDC, IIT Delhi',
        period: '2025 – 2026',
        summary:
          'Represented the Entrepreneurship Development Cell at IIT Delhi, promoting student entrepreneurship programs and community initiatives.',
      },
    ],
    achievements: [
      {
        id: 'ach-1',
        title: 'Smart India Hackathon (SIH) 2026',
        organization: 'Team Project — K4kissan',
        date: '2026',
        detail:
          'Built and presented an agricultural supply-chain marketplace connecting farmers and FPOs directly with bulk buyers.',
        url: 'https://lnkd.in/p/gquuHGb4',
      },
      {
        id: 'ach-2',
        title: '5 Google Cloud Skill Badges',
        organization: 'GeeksforGeeks × Google Cloud',
        date: 'Learn with Communities',
        detail:
          'Cloud Vision API, Google Cloud Compute, IAM & Service Accounts, Website Deployment, and Gemini Enterprise Applications.',
        url: 'https://lnkd.in/p/gGXc_CCg',
      },
      {
        id: 'ach-4',
        title: '2-Day Generative AI Mastermind',
        organization: 'Outskill',
        date: 'Completed',
        detail: 'Hands-on training covering practical generative AI workflows and applications.',
        url: 'https://lnkd.in/p/gSCxkxKv',
      },
      {
        id: 'ach-6',
        title: '#geekstreak 21 Days POTD Challenge',
        organization: 'GeeksforGeeks × NPCI',
        date: 'Active Streak',
        detail: 'Practicing daily Data Structures & Algorithms problem solving publicly on LinkedIn.',
      },
    ],
    interests: [
      {
        title: 'Video Editing',
        detail:
          'Pro-level editing that earned the Social Media Head role at GFG SRMCEM, plus paid reel editing work for tech educators.',
      },
      {
        title: 'Teaching',
        detail:
          'Part-Time tutoring for school students alongside engineering studies, sharpening clear communication and fundamentals.',
      },
      {
        title: 'Public Speaker',
        detail:
          'Love connecting with people—sharpened my stage presence through the dramatics club and anchoring college tech events.',
      },
      {
        title: 'Artist',
        detail:
          'Creating and selling original artwork across sketching, painting, crafting, and visual art, with creating content around my process on YouTube and Instagram.',
      },
    ],
    socials: [
      { label: 'GitHub', url: 'https://github.com/saumy-chaurasia' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/saumy-chaurasia/' },
      { label: 'Instagram', url: 'https://www.instagram.com/saumy_zone/' },
    ],
  },
  projects: [
    {
      id: 'k4kissan',
      title: 'K4kissan',
      client: 'Smart India Hackathon 2026',
      year: '2026',
      category: 'Full-Stack',
      projectType: 'Team Project',
      featured: true,
      visualType: 'image',
      imageUrl: '/assets/aistudio/k4kissan_poster.jpg',
      videoUrl: '/assets/aistudio/k4kissan_demo_web.mp4?v=3',
      imageAlt:
        'K4kissan direct farmer-to-buyer marketplace live walkthrough video',
      role: 'Web Marketplace & AI Feature Developer',
      deliverables: ['JavaScript', 'Web Platform', 'AI Integration', 'Logistics Matching'],
      summary:
        'Direct farmer-to-buyer B2B marketplace reducing intermediaries with transport matching and AI guidance.',
      description:
        'Built for Smart India Hackathon (SIH) 2026, K4kissan connects farmers and Farmer Producer Organizations (FPOs) directly with bulk buyers to improve price transparency and streamline rural-to-market logistics.',
      challenge:
        'Multi-layer intermediaries leave farmers with unfair pricing while bulk buyers face inefficient coordination and unpredictable transport availability.',
      outcome:
        'Built and presented as a complete Smart India Hackathon 2026 agricultural supply-chain solution combining marketplace discovery, logistics matching, and user-facing AI guidance.',
      features: [
        'Direct B2B marketplace connecting farmers/FPOs with bulk buyers',
        'Transport and logistics matching workflow',
        'Fair price discovery across listings',
        'AI-guided assistance for marketplace users',
      ],
      liveUrl: 'https://github.com/saumy-chaurasia/K4kissan',
      metrics: [
        { label: 'Event', value: 'SIH 2026' },
        { label: 'Model', value: 'Direct B2B' },
        { label: 'Format', value: 'Team Build' },
      ],
    },
    {
      id: 'medilens-ai',
      title: 'MediLens AI',
      client: 'Personal Healthcare Project',
      year: '2026',
      category: 'AI / ML',
      projectType: 'Individual Project',
      visualType: 'image',
      imageUrl: '/assets/aistudio/medilens_poster.jpg',
      videoUrl: '/assets/aistudio/medilens_demo_web.mp4?v=2',
      imageAlt:
        'MediLens AI prescription scanner and 24-hour care plan live walkthrough video',
      role: 'Full-Stack & AI Developer',
      deliverables: ['Python', 'Flask', 'MySQL', 'OpenCV', 'Tesseract OCR', 'Gemini & Grok AI'],
      summary:
        'AI prescription scanner turning handwritten prescriptions into readable explanations and medication schedules.',
      description:
        'MediLens AI digitizes prescription images using OpenCV preprocessing and Tesseract OCR, then leverages Gemini and Grok AI behind a Flask and MySQL backend to produce structured daily medication routines.',
      challenge:
        'Handwritten and complex medical prescriptions are frequently difficult for patients to read and track accurately, causing missed doses and confusion.',
      outcome:
        'Completed a functional AI healthcare assistant prototype in October 2026 that streamlines reading prescriptions and managing daily schedules.',
      features: [
        'Prescription image scanning and OCR extraction via OpenCV & Tesseract',
        'AI-powered parsing and plain-language explanation using Gemini & Grok AI',
        'Automated daily medication schedule generation',
        'Persistent Flask and MySQL backend storage',
      ],
      liveUrl: 'https://github.com/saumy-chaurasia/MedScan-Ai',
      metrics: [
        { label: 'Completed', value: 'Oct 2026' },
        { label: 'OCR Engine', value: 'Tesseract' },
        { label: 'Backend', value: 'Flask/MySQL' },
      ],
    },
    {
      id: 'dukan-dost',
      title: 'Dukan-Dost',
      client: 'Local Retail Tool',
      year: '2026',
      category: 'Web',
      projectType: 'Individual / Adapted',
      visualType: 'image',
      imageUrl: '/assets/aistudio/dukandost_poster.jpg',
      videoUrl: '/assets/aistudio/dukandost_demo_web.mp4?v=2',
      imageAlt:
        'Dukan-Dost offline-first Hindi/English inventory web app live walkthrough video',
      role: 'TypeScript & Offline Web Developer',
      deliverables: ['TypeScript', 'IndexedDB', 'Bilingual UI', 'WhatsApp Reorder'],
      summary:
        'Offline-first TypeScript inventory web app built for Indian shopkeepers with Hindi/English switching.',
      description:
        'Tailored for small retail shops that cannot rely on constant internet or complex English-only software, Dukan-Dost runs fast directly in the browser using IndexedDB local persistence.',
      challenge:
        'Neighborhood shopkeepers often abandon traditional inventory tools because they are slow, internet-dependent, or unavailable in Hindi.',
      outcome:
        'Delivered a lightweight, reliable offline inventory application featuring instant sales logging, multi-unit stock handling, and WhatsApp reorder integration.',
      features: [
        'Offline-first local storage architecture using IndexedDB',
        'Ultra-fast daily sales logging',
        'Multi-unit inventory tracking',
        '1-tap Hindi / English language toggle & WhatsApp reorder integration',
      ],
      liveUrl: 'https://github.com/saumy-chaurasia/Dukan-Dost',
      metrics: [
        { label: 'Storage', value: 'IndexedDB' },
        { label: 'Languages', value: 'EN / HI' },
        { label: 'Architecture', value: 'Offline' },
      ],
    },
  ],
};
