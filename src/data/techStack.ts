export type ConceptIconKey =
  | 'database'
  | 'webhook'
  | 'websockets'
  | 'searchCode'
  | 'sparkles'
  | 'trees'
  | 'smartphone'
  | 'layers'
  | 'cpu'
  | 'bookOpen'
  | 'bot'
  | 'network'
  | 'terminal'
  | 'layout'
  | 'mousePointer'
  | 'component'
  | 'gitFork'
  | 'users'
  | 'radar'
  | 'shieldAlert'
  | 'globe'
  | 'search'
  | 'folderSearch'
  | 'shieldCheck'
  | 'fish'
  | 'keyRound'
  | 'scanText'
  | 'fileText'
  | 'fileCode'
  | 'fileSpreadsheet'
  | 'fileCheck'
  | 'qrCode';

export interface TechStackItem {
  name: string;
  category: string;
  logo?: string;
  darkInvert?: boolean;
  iconKey?: ConceptIconKey;
  iconColor?: string;
}

export const TECH_STACK_ITEMS: TechStackItem[] = [
  // PROGRAMMING LANGUAGES
  { name: 'Python', category: 'Programming Languages', logo: '/logos/python.svg' },
  { name: 'JavaScript', category: 'Programming Languages', logo: '/logos/javascript.svg' },
  { name: 'TypeScript', category: 'Programming Languages', logo: '/logos/typescript.svg' },
  { name: 'C', category: 'Programming Languages', logo: '/logos/c.svg' },
  { name: 'Java', category: 'Programming Languages', logo: '/logos/java.svg' },
  { name: 'SQL', category: 'Programming Languages', iconKey: 'database', iconColor: '#336791' },
  { name: 'HTML5', category: 'Programming Languages', logo: '/logos/html5.svg' },
  { name: 'CSS3', category: 'Programming Languages', logo: '/logos/css3.svg' },
  { name: 'LaTeX', category: 'Programming Languages', logo: '/logos/latex.svg', darkInvert: true },

  // FRONTEND DEVELOPMENT
  { name: 'React', category: 'Frontend', logo: '/logos/react.svg' },
  { name: 'Next.js', category: 'Frontend', logo: '/logos/nextjs.svg', darkInvert: true },
  { name: 'Vite', category: 'Frontend', logo: '/logos/vite.svg' },
  { name: 'Tailwind CSS', category: 'Frontend', logo: '/logos/tailwindcss.svg' },
  { name: 'Bootstrap', category: 'Frontend', logo: '/logos/bootstrap.svg' },
  { name: 'Material UI', category: 'Frontend', logo: '/logos/material-ui.svg' },
  { name: 'Framer Motion', category: 'Frontend', logo: '/logos/framer-motion.svg' },
  { name: 'Konva.js', category: 'Frontend', logo: '/logos/konva.svg' },

  // BACKEND DEVELOPMENT
  { name: 'FastAPI', category: 'Backend', logo: '/logos/fastapi.svg' },
  { name: 'Flask', category: 'Backend', logo: '/logos/flask.svg', darkInvert: true },
  { name: 'Node.js', category: 'Backend', logo: '/logos/nodejs.svg' },
  { name: 'Socket.IO', category: 'Backend', logo: '/logos/socketio.svg', darkInvert: true },
  { name: 'REST APIs', category: 'Backend', iconKey: 'webhook', iconColor: '#10B981' },
  { name: 'WebSockets', category: 'Backend', iconKey: 'websockets', iconColor: '#6366F1' },
  { name: 'Swagger', category: 'Backend', logo: '/logos/swagger.svg' },

  // DATABASES & VECTOR SEARCH
  { name: 'Firebase', category: 'Databases & Vector Search', logo: '/logos/firebase.svg' },
  { name: 'Firestore', category: 'Databases & Vector Search', logo: '/logos/firebase.svg' },
  { name: 'PostgreSQL', category: 'Databases & Vector Search', logo: '/logos/postgresql.svg' },
  { name: 'MongoDB', category: 'Databases & Vector Search', logo: '/logos/mongodb.svg' },
  { name: 'Redis', category: 'Databases & Vector Search', logo: '/logos/redis.svg' },
  { name: 'Qdrant', category: 'Databases & Vector Search', logo: '/logos/qdrant.svg' },
  { name: 'FAISS', category: 'Databases & Vector Search', iconKey: 'searchCode', iconColor: '#0467DF' },

  // AI & MACHINE LEARNING
  { name: 'PyTorch', category: 'AI & Machine Learning', logo: '/logos/pytorch.svg' },
  { name: 'TensorFlow', category: 'AI & Machine Learning', logo: '/logos/tensorflow.svg' },
  { name: 'Keras', category: 'AI & Machine Learning', logo: '/logos/keras.svg' },
  { name: 'XGBoost', category: 'AI & Machine Learning', logo: '/logos/xgboost.png' },
  { name: 'CatBoost', category: 'AI & Machine Learning', iconKey: 'sparkles', iconColor: '#F59E0B' },
  { name: 'Random Forest', category: 'AI & Machine Learning', iconKey: 'trees', iconColor: '#22C55E' },
  { name: 'Pandas', category: 'AI & Machine Learning', logo: '/logos/pandas.svg' },
  { name: 'OpenCV', category: 'AI & Machine Learning', logo: '/logos/opencv.svg' },
  { name: 'YOLOv8', category: 'AI & Machine Learning', logo: '/logos/yolo.svg', darkInvert: true },
  { name: 'MobileNetV2', category: 'AI & Machine Learning', iconKey: 'smartphone', iconColor: '#FF6F00' },
  { name: 'ResNet50', category: 'AI & Machine Learning', iconKey: 'layers', iconColor: '#14B8A6' },
  { name: 'Sentence Transformers', category: 'AI & Machine Learning', iconKey: 'cpu', iconColor: '#8B5CF6' },

  // GENERATIVE AI & LLM DEVELOPMENT
  { name: 'Ollama', category: 'Generative AI & LLMs', logo: '/logos/ollama.svg', darkInvert: true },
  { name: 'LM Studio', category: 'Generative AI & LLMs', logo: '/logos/lmstudio.svg', darkInvert: true },
  { name: 'LangGraph', category: 'Generative AI & LLMs', logo: '/logos/langgraph.svg', darkInvert: true },
  { name: 'Qwen', category: 'Generative AI & LLMs', logo: '/logos/qwen.svg' },
  { name: 'Gemma', category: 'Generative AI & LLMs', logo: '/logos/gemma.svg' },
  { name: 'RAG', category: 'Generative AI & LLMs', iconKey: 'bookOpen', iconColor: '#0EA5E9' },
  { name: 'AI Agents', category: 'Generative AI & LLMs', iconKey: 'bot', iconColor: '#8B5CF6' },
  { name: 'Vector Embeddings', category: 'Generative AI & LLMs', iconKey: 'network', iconColor: '#EC4899' },
  { name: 'Semantic Search', category: 'Generative AI & LLMs', iconKey: 'searchCode', iconColor: '#14B8A6' },
  { name: 'Prompt Engineering', category: 'Generative AI & LLMs', iconKey: 'terminal', iconColor: '#F59E0B' },

  // AI-POWERED DEVELOPMENT TOOLS
  { name: 'ChatGPT', category: 'AI Dev Tools', logo: '/logos/openai.svg', darkInvert: true },
  { name: 'Claude', category: 'AI Dev Tools', logo: '/logos/claude.svg' },
  { name: 'Gemini', category: 'AI Dev Tools', logo: '/logos/gemini.svg' },
  { name: 'Codex', category: 'AI Dev Tools', logo: '/logos/openai.svg', darkInvert: true },
  { name: 'Google Antigravity', category: 'AI Dev Tools', logo: '/logos/antigravity.svg' },
  { name: 'Google Stitch', category: 'AI Dev Tools', logo: '/logos/stitch.png' },
  { name: 'Google AI Studio', category: 'AI Dev Tools', logo: '/logos/aistudio.png' },
  { name: 'Lovable', category: 'AI Dev Tools', logo: '/logos/lovable.svg' },
  { name: 'Bolt.new', category: 'AI Dev Tools', logo: '/logos/bolt.svg' },

  // UI/UX & PRODUCT DESIGN
  { name: 'Figma', category: 'UI/UX & Product Design', logo: '/logos/figma.svg' },
  { name: 'Notion', category: 'UI/UX & Product Design', logo: '/logos/notion.svg' },
  { name: 'Wireframing', category: 'UI/UX & Product Design', iconKey: 'layout', iconColor: '#6366F1' },
  { name: 'Prototyping', category: 'UI/UX & Product Design', iconKey: 'mousePointer', iconColor: '#F97316' },
  { name: 'Design Systems', category: 'UI/UX & Product Design', iconKey: 'component', iconColor: '#EC4899' },
  { name: 'Information Architecture', category: 'UI/UX & Product Design', iconKey: 'gitFork', iconColor: '#0EA5E9' },
  { name: 'User Research', category: 'UI/UX & Product Design', iconKey: 'users', iconColor: '#10B981' },
  { name: 'Interaction Design', category: 'UI/UX & Product Design', iconKey: 'sparkles', iconColor: '#A855F7' },

  // DESKTOP & MOBILE DEVELOPMENT
  { name: 'Tauri', category: 'Desktop & Mobile', logo: '/logos/tauri.svg' },
  { name: 'Flutter', category: 'Desktop & Mobile', logo: '/logos/flutter.svg' },
  { name: 'Rust', category: 'Desktop & Mobile', logo: '/logos/rust.svg', darkInvert: true },

  // CYBERSECURITY
  { name: 'Kali Linux', category: 'Cybersecurity', logo: '/logos/kali-linux.svg' },
  { name: 'Nmap', category: 'Cybersecurity', iconKey: 'radar', iconColor: '#2563EB' },
  { name: 'Nessus', category: 'Cybersecurity', iconKey: 'shieldAlert', iconColor: '#00A5B5' },
  { name: 'Shodan', category: 'Cybersecurity', iconKey: 'globe', iconColor: '#EF4444' },
  { name: 'Subfinder', category: 'Cybersecurity', iconKey: 'search', iconColor: '#0EA5E9' },
  { name: 'Gobuster', category: 'Cybersecurity', iconKey: 'folderSearch', iconColor: '#F59E0B' },
  { name: 'VirusTotal', category: 'Cybersecurity', logo: '/logos/virustotal.svg' },
  { name: 'Google Safe Browsing', category: 'Cybersecurity', iconKey: 'shieldCheck', iconColor: '#34A853' },
  { name: 'PhishTank', category: 'Cybersecurity', iconKey: 'fish', iconColor: '#F97316' },
  { name: 'Web Crypto API', category: 'Cybersecurity', iconKey: 'keyRound', iconColor: '#EAB308' },

  // CLOUD & DEPLOYMENT
  { name: 'Vercel', category: 'Cloud & Deployment', logo: '/logos/vercel.svg', darkInvert: true },
  { name: 'Render', category: 'Cloud & Deployment', logo: '/logos/render.svg', darkInvert: true },
  { name: 'Railway', category: 'Cloud & Deployment', logo: '/logos/railway.svg', darkInvert: true },
  { name: 'Netlify', category: 'Cloud & Deployment', logo: '/logos/netlify.svg' },
  { name: 'Oracle Cloud', category: 'Cloud & Deployment', logo: '/logos/oracle.svg' },
  { name: 'Cloudflare', category: 'Cloud & Deployment', logo: '/logos/cloudflare.svg' },
  { name: 'Ubuntu', category: 'Cloud & Deployment', logo: '/logos/ubuntu.svg' },
  { name: 'Namecheap', category: 'Cloud & Deployment', logo: '/logos/namecheap.svg' },

  // AUTHENTICATION
  { name: 'Firebase Authentication', category: 'Authentication', logo: '/logos/firebase.svg' },
  { name: 'Google OAuth', category: 'Authentication', logo: '/logos/google.svg' },

  // DOCUMENT PROCESSING & AUTOMATION
  { name: 'Tesseract OCR', category: 'Document Processing', iconKey: 'scanText', iconColor: '#4285F4' },
  { name: 'PyMuPDF', category: 'Document Processing', iconKey: 'fileText', iconColor: '#22C55E' },
  { name: 'ReportLab', category: 'Document Processing', iconKey: 'fileCode', iconColor: '#E11D48' },
  { name: 'OpenPyXL', category: 'Document Processing', iconKey: 'fileSpreadsheet', iconColor: '#10B981' },
  { name: 'PDF Generation', category: 'Document Processing', iconKey: 'fileCheck', iconColor: '#EF4444' },
  { name: 'QR Code Generation', category: 'Document Processing', iconKey: 'qrCode', iconColor: 'currentColor' },

  // DEVELOPMENT & PRODUCTIVITY TOOLS
  { name: 'Git', category: 'Dev & Productivity', logo: '/logos/git.svg' },
  { name: 'GitHub', category: 'Dev & Productivity', logo: '/logos/github.svg', darkInvert: true },
  { name: 'Postman', category: 'Dev & Productivity', logo: '/logos/postman.svg' },
  { name: 'Swagger UI', category: 'Dev & Productivity', logo: '/logos/swagger.svg' },
  { name: 'Kaggle', category: 'Dev & Productivity', logo: '/logos/kaggle.svg' },
  { name: 'npm', category: 'Dev & Productivity', logo: '/logos/npm.svg' },
  { name: 'pip', category: 'Dev & Productivity', logo: '/logos/pip.svg' },
  { name: 'Telegram Bot API', category: 'Dev & Productivity', logo: '/logos/telegram.svg' },
  { name: 'SSH', category: 'Dev & Productivity', iconKey: 'terminal', iconColor: '#4EAA25' },
  { name: 'tmux', category: 'Dev & Productivity', logo: '/logos/tmux.svg' },
];
