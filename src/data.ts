export const projects = [
  {
    id: 'ayuflow', title: 'AyuFlow', category: 'Full Stack', description: '',
    image: '', tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'pgvector', 'Gemini API'],
    timeline: '', links: { github: '#', external: '#' }
  },
  {
    id: 'fixfox',
    title: 'FixFox – Autonomous Healing Platform',
    category: 'AI/Ops • Platform',
    description: 'Autonomous decision engine for real-time anomaly detection and system healing across diverse chaos vectors. Built for high-precision infrastructure management.',
    image: 'FixFox.png',
    tech: ['Node.js', 'React', 'AI Agents', 'Automation'],
    timeline: 'Mar 2026 – Present',
    links: { github: 'https://github.com/Abhyoday-001/FixFox', external: '#' }
  },
  {
    id: 'legalyze',
    title: 'Legalyze',
    category: 'Full Stack • Web App',
    description: 'Transform Complex Legal Contracts Into Visual Stories',
    image: 'Legal.jpeg',
    tech: ['Python', 'Flask', 'JavaScript', 'HTML/CSS'],
    timeline: '2025 – Present',
    links: { github: 'https://github.com/Abhyoday-001/Legalyze', external: 'https://legalyze-1.onrender.com/' }
  },
  {
    id: 'yojna-ai',
    title: 'Yojna AI',
    category: 'AI/ML • Government Schemes',
    description: 'RAG-based chatbots and full-stack platform helping individuals easily discover and navigate government schemes tailored to their profiles.',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=500', 
    tech: ['RAG', 'Gen AI', 'Full Stack', 'Chatbot'],
    timeline: '2026 – Present',
    links: { github: '#', external: '#' }
  },
  {
    id: 'ai-fashion-assistant',
    title: 'AI Fashion Assistant Bot',
    category: 'AI/ML • E-Commerce',
    description: 'Intelligent AI assistant bot that provides personalized outfit recommendations based on the occasion, user age, and gender.',
    image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=500',
    tech: ['Gen AI', 'NLP', 'Python', 'Recommendation System'],
    timeline: '2026 – Present',
    links: { github: 'https://github.com/Abhyoday-001/DareX-AI', external: '#' }
  },
  {
    id: 'flood-detector',
    title: 'Flood Detector',
    category: 'AI/ML • Hackathon Winner',
    description: 'AI-based flood prediction and alert system using real-time data from APIs and sensors. Features mapping integration and region-specific warnings.',
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=500',
    tech: ['Python', 'APIs', 'Machine Learning'],
    timeline: 'Jan 2025 – Feb 2025',
    links: { github: '#', external: '#' }
  },
  {
    id: 'eduverse',
    title: 'EduVerse – Rural Education Platform',
    category: 'Mobile Development • Education',
    description: 'Mobile app delivering offline educational content to rural areas. Built with Flutter and Firebase, enabling lecture downloads and interactive modules.',
    image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=500',
    tech: ['Flutter', 'Firebase', 'Offline Sync'],
    timeline: 'Mar 2024 – Apr 2025',
    links: { github: '#', external: '#' }
  },
  {
    id: 'tapnex',
    title: 'TAPnex Mobile Application',
    category: 'Mobile App • FinTech',
    description: 'Mobile app with role-based login, NFC payment integration, Firebase authentication, and UPI payments. Enhanced volunteer workflows and operations.',
    image: 'https://images.pexels.com/photos/265667/pexels-photo-265667.jpeg?auto=compress&cs=tinysrgb&w=500',
    tech: ['Flutter', 'Firebase', 'NFC', 'UPI'],
    timeline: '2025 – Present',
    links: { github: '#', external: '#' }
  },
  {
    id: 'startup-validator',
    title: 'Startup Idea Validator',
    category: 'AI/ML • Full Stack',
    description: 'AI-powered platform to validate and refine startup ideas using market analysis and LLM orchestration. Features a dynamic dashboard and real-time validation.',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=500', 
    tech: ['Next.js', 'Express', 'MongoDB', 'Gen AI'],
    timeline: 'Mar 2026 – Present',
    links: { github: '#', external: '#' }
  },
  {
    id: 'gullak',
    title: 'Gullak – Financial Education Platform',
    category: 'Financial Education • Children (Ages 4-18)',
    description: 'Financial literacy app designed for children to learn money management through games, quizzes, and interactive lessons, building strong financial habits from an early age.',
    image: 'Gullak.png', 
    tech: ['Flutter', 'Firebase', 'Gamification'],
    timeline: '2025 – Present',
    links: { github: 'https://github.com/Abhyoday-001/SIH', external: '#' }
  },
  {
    id: 'aarogya-ai',
    title: 'AAROGYA AI',
    category: 'Healthcare • Full Stack',
    description: 'Flask-based diagnostic tool for rural health workers using Gemini AI to provide suggestions and triage. Supports voice, image, and text inputs with ABDM-compatible record generation.',
    image: 'Aarogya.png',
    tech: ['Python', 'Flask', 'Gemini AI', 'ABDM Integration'],
    timeline: '2025 – Present',
    links: { github: 'https://github.com/Abhyoday-001/AarogyaAI', external: '#' }
  },
  {
    id: 'kaammitra',
    title: 'KAAMmitra - Your Work Friend',
    category: 'Employment • Full Stack Connector',
    description: 'AI platform connecting clients with skilled workers using Gemini API for intelligent matching and Twilio for real-time SMS alerts, featuring dedicated portals for clients, workers, and admins.',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=500',
    tech: ['Flask', 'Supabase', 'Gemini API', 'Twilio'],
    timeline: '2025 – Present',
    links: { github: '#', external: '#' }
  },
];

export const skills = [
  // AI/ML & Data - The Core
  { id: 'python', name: 'Python', level: 95, category: 'AI/ML', description: 'Advanced system architecture and data processing.' },
  { id: 'gen-ai', name: 'Gen AI', level: 92, category: 'AI/ML', description: 'LLM orchestration, prompt engineering, and agentic workflows.' },
  { id: 'llms', name: 'LLMs/RAG', level: 88, category: 'AI/ML', description: 'Building context-aware systems with Retrieval Augmented Generation.' },
  { id: 'langchain', name: 'LangChain', level: 85, category: 'AI/ML', description: 'Orchestrating complex AI agent chains and tool use.' },
  { id: 'numpy', name: 'Numpy', level: 90, category: 'AI/ML', description: 'High-performance numerical computing and array processing.' },
  { id: 'sklearn', name: 'Scikit-learn', level: 88, category: 'AI/ML', description: 'Machine learning algorithms and predictive modeling.' },
  
  // Web Ecosystem - The Interface
  { id: 'react', name: 'React.js', level: 92, category: 'Web', description: 'Modern component-based UI development and state management.' },
  { id: 'nextjs', name: 'Next.js', level: 90, category: 'Web', description: 'Server-side rendering and optimized full-stack architectures.' },
  { id: 'nodejs', name: 'Node.js', level: 85, category: 'Web', description: 'Scalable server-side JavaScript and API development.' },
  { id: 'flask', name: 'Flask', level: 85, category: 'Web', description: 'Lightweight Python web services and RESTful APIs.' },
  { id: 'rest', name: 'REST APIs', level: 90, category: 'Web', description: 'Secure and efficient system-to-system communication.' },
  
  // Infrastructure & Tools
  { id: 'firebase', name: 'Firebase', level: 88, category: 'Tools', description: 'Real-time databases, authentication, and cloud functions.' },
  { id: 'mongodb', name: 'MongoDB', level: 82, category: 'Tools', description: 'NoSQL document storage for flexible data modeling.' },
  { id: 'git', name: 'Git', level: 92, category: 'Tools', description: 'Distributed version control and collaboration.' },
  { id: 'github', name: 'GitHub', level: 90, category: 'Tools', description: 'Development platform and continuous integration.' }
];

export const experience = [
  { role: 'Gen AI Engineer Intern', company: 'Dstarix Techno Pvt Ltd', period: 'Jul 2026 – Nov 2026', description: 'Building multi-agent AI systems and LLM-powered chatbots using LangChain, LangGraph, and RAG pipelines.', tech: [] },
  { role: 'Software Engineer Intern', company: 'Biglyp', period: 'Jul 2026 – Aug 2026', description: 'Worked across the frontend and backend (Next.js, Node.js, REST APIs, databases) of a fintech platform\nDesigned schemas with Drizzle ORM (SQLite / Cloudflare D1) for fee-dues and EMI financing in Biglyp Enroll\nBuilt backend API routes on Cloudflare Workers, following the existing route and migration conventions of the codebase', tech: [] },
  { role: 'Software Test Engineer Intern', company: 'Wizzybox Private Limited', period: 'Jun 2026 – Aug 2026', description: 'Designed and executed 50+ manual and automated test cases, improving test coverage by 40% across core application modules.\nIdentified and tracked 20+ defects using structured bug-reporting workflows, reducing regression failures by 30% in production releases.', tech: [] },
  { role: 'Google Student Ambassador (Gemini)', company: 'Google', period: 'May 2026 – Jul 2026', description: 'Organized 3+ technical workshops on Gemini API and Google Cloud AI tools, driving 60% increase in student developer tool adoption on campus.', tech: [] },
  { role: 'Mobile Application Developer Intern', company: 'TAPnex', period: 'Jul 2025 – Dec 2025', description: 'Built a cross-platform mobile app with role-based auth and NFC payment integration, reducing volunteer onboarding time by 50%.', tech: [] },
  { role: 'Campus Ambassador', company: 'E-Cell IIT Bombay', period: 'Jun 2025 – Dec 2025', description: 'Promoted E-Cell programs to 200+ students, driving a 35% increase in campus participation for entrepreneurship events.', tech: [] }
];

export const stats = [
  { label: 'CGPA', value: 9.025, target: 9.025 },
  { label: 'Projects', value: 3, target: 10 },
  { label: 'Certifications', value: 5, target: 5 }
];

export const certificates = [
  {
    id: 'tata-genai',
    title: 'Tata - GenAI Powered Data Analytics Job Simulation',
    org: 'Forage',
    link: '#',
    issuer: 'Tata',
    date: 'Oct 2025'
  },
  {
    id: 'cloud-fundamentals',
    title: 'Fundamentals of Cloud Computing',
    org: 'LearnQuest',
    link: '#',
    issuer: 'LearnQuest',
    date: 'Aug 2025'
  },
  {
    id: 'deloitte-js',
    title: 'Engineering & Technology Job Simulation',
    org: 'Deloitte (Forage)',
    link: '#',
    issuer: 'Deloitte'
  },
  {
    id: 'jpmc-js',
    title: 'Software Engineering Job Simulation',
    org: 'J.P. Morgan Chase & Co. (Forage)',
    link: '#',
    issuer: 'JPMC'
  },
  {
    id: 'google-gen-ai',
    title: 'Generative AI: Transforming Your Organization',
    org: 'Google Cloud via Coursera',
    link: '#',
    issuer: 'Google Cloud'
  }
];

export const achievements = [
  { id: 'prompt-wars-runner-up', title: 'Runner-up – Prompt Wars, by Google Developer Group and Hack2skill', org: 'Google Developer Group and Hack2skill', type: 'Runner-up' },
  {
    id: 'tagx-winner',
    title: 'Winner – TagX',
    org: 'Jain University',
    type: 'Win'
  },
  {
    id: 'iiitl-level-3',
    title: 'Reached Level 3',
    org: 'IIIT Lucknow Hackathon',
    type: 'Win'
  },
  {
    id: 'decryptx-3rd',
    title: '3rd position – Decryptx',
    org: 'Jain University',
    type: 'Win'
  },
  {
    id: 'cheat-better-2nd',
    title: '2nd position – Cheat Better',
    org: 'Jain University',
    type: 'Win'
  },
  {
    id: 'google-agentic-ai-2',
    title: '2nd level – Google Agentic AI hackathon',
    org: 'Google',
    type: 'Selection'
  },
  {
    id: 'bjs-finalist',
    title: 'Top 50 Finalist',
    org: 'BJS IT Hackathon',
    type: 'Selection'
  },
  {
    id: 'tutedude-rank',
    title: 'Secured 18th position',
    org: 'Tutedude Web Dev Hackathon (PAN India)',
    type: 'Win'
  }
];
