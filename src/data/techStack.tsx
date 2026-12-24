import type { ReactNode } from 'react';
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiC,
  SiHtml5,
  SiLatex,
  SiReact,
  SiNextdotjs,
  SiVite,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiFramer,
  SiKonva,
  SiFastapi,
  SiFlask,
  SiNodedotjs,
  SiSocketdotio,
  SiSwagger,
  SiFirebase,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiQdrant,
  SiMeta,
  SiPytorch,
  SiTensorflow,
  SiKeras,
  SiPandas,
  SiOpencv,
  SiHuggingface,
  SiOllama,
  SiLangchain,
  SiAlibabacloud,
  SiGooglegemini,
  SiAnthropic,
  SiNotion,
  SiTauri,
  SiFlutter,
  SiRust,
  SiKalilinux,
  SiVirustotal,
  SiVercel,
  SiRender,
  SiRailway,
  SiNetlify,
  SiCloudflare,
  SiUbuntu,
  SiNamecheap,
  SiGit,
  SiGithub,
  SiPostman,
  SiKaggle,
  SiNpm,
  SiTelegram,
  SiGnubash,
  SiTmux,
} from 'react-icons/si';
import { FaCss3Alt, FaDatabase, FaJava } from 'react-icons/fa6';
import {
  ArrowLeftRight,
  BookOpenCheck,
  Bot,
  BrainCircuit,
  Component,
  Crosshair,
  FileCheck2,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Fish,
  FolderSearch,
  GitFork,
  Globe,
  HeartHandshake,
  KeyRound,
  Layers,
  LayoutTemplate,
  MousePointerClick,
  Network,
  QrCode,
  Radar,
  ScanText,
  Search,
  SearchCode,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Trees,
  TrendingUp,
  Users,
  Wand2,
  Webhook,
  Zap,
} from 'lucide-react';

export interface TechStackItem {
  name: string;
  category: string;
  icon: ReactNode;
}

const ICON_SIZE = 26;

const OpenAILogo = ({ color = '#10A37F' }: { color?: string }) => (
  <svg viewBox="0 0 24 24" width={ICON_SIZE} height={ICON_SIZE} fill={color} aria-hidden="true">
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
  </svg>
);

const FigmaColorLogo = () => (
  <svg viewBox="0 0 38 57" width={ICON_SIZE} height={ICON_SIZE} aria-hidden="true">
    <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" />
    <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0Z" />
    <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" />
    <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" />
    <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" />
  </svg>
);

const GoogleColorLogo = () => (
  <svg viewBox="0 0 24 24" width={ICON_SIZE} height={ICON_SIZE} aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
  </svg>
);

const OracleCloudLogo = () => (
  <svg viewBox="0 0 24 24" width={ICON_SIZE} height={ICON_SIZE} fill="none" aria-hidden="true">
    <rect x="2" y="6.5" width="20" height="11" rx="5.5" stroke="#F80000" strokeWidth="3.2" />
  </svg>
);

export const TECH_STACK_ITEMS: TechStackItem[] = [
  // PROGRAMMING LANGUAGES
  { name: 'Python', category: 'Programming Languages', icon: <SiPython size={ICON_SIZE} color="#3776AB" /> },
  { name: 'JavaScript', category: 'Programming Languages', icon: <SiJavascript size={ICON_SIZE} color="#F7DF1E" /> },
  { name: 'TypeScript', category: 'Programming Languages', icon: <SiTypescript size={ICON_SIZE} color="#3178C6" /> },
  { name: 'C', category: 'Programming Languages', icon: <SiC size={ICON_SIZE} color="#5C8DBC" /> },
  { name: 'Java', category: 'Programming Languages', icon: <FaJava size={ICON_SIZE} color="#ED8B00" /> },
  { name: 'SQL', category: 'Programming Languages', icon: <FaDatabase size={ICON_SIZE} color="#336791" /> },
  { name: 'HTML5', category: 'Programming Languages', icon: <SiHtml5 size={ICON_SIZE} color="#E34F26" /> },
  { name: 'CSS3', category: 'Programming Languages', icon: <FaCss3Alt size={ICON_SIZE} color="#1572B6" /> },
  { name: 'LaTeX', category: 'Programming Languages', icon: <SiLatex size={ICON_SIZE} color="#008080" /> },

  // FRONTEND DEVELOPMENT
  { name: 'React', category: 'Frontend', icon: <SiReact size={ICON_SIZE} color="#61DAFB" /> },
  { name: 'Next.js', category: 'Frontend', icon: <SiNextdotjs size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'Vite', category: 'Frontend', icon: <SiVite size={ICON_SIZE} color="#646CFF" /> },
  { name: 'Tailwind CSS', category: 'Frontend', icon: <SiTailwindcss size={ICON_SIZE} color="#06B6D4" /> },
  { name: 'Bootstrap', category: 'Frontend', icon: <SiBootstrap size={ICON_SIZE} color="#7952B3" /> },
  { name: 'Material UI', category: 'Frontend', icon: <SiMui size={ICON_SIZE} color="#007FFF" /> },
  { name: 'Framer Motion', category: 'Frontend', icon: <SiFramer size={ICON_SIZE} color="#0055FF" /> },
  { name: 'Konva.js', category: 'Frontend', icon: <SiKonva size={ICON_SIZE} color="#0D83CD" /> },

  // BACKEND DEVELOPMENT
  { name: 'FastAPI', category: 'Backend', icon: <SiFastapi size={ICON_SIZE} color="#009688" /> },
  { name: 'Flask', category: 'Backend', icon: <SiFlask size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'Node.js', category: 'Backend', icon: <SiNodedotjs size={ICON_SIZE} color="#339933" /> },
  { name: 'Socket.IO', category: 'Backend', icon: <SiSocketdotio size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'REST APIs', category: 'Backend', icon: <Webhook size={ICON_SIZE} color="#10B981" /> },
  { name: 'WebSockets', category: 'Backend', icon: <ArrowLeftRight size={ICON_SIZE} color="#6366F1" /> },
  { name: 'Swagger', category: 'Backend', icon: <SiSwagger size={ICON_SIZE} color="#85EA2D" /> },

  // DATABASES & VECTOR SEARCH
  { name: 'Firebase', category: 'Databases & Vector Search', icon: <SiFirebase size={ICON_SIZE} color="#FFCA28" /> },
  { name: 'Firestore', category: 'Databases & Vector Search', icon: <SiFirebase size={ICON_SIZE} color="#FF8F00" /> },
  { name: 'PostgreSQL', category: 'Databases & Vector Search', icon: <SiPostgresql size={ICON_SIZE} color="#4169E1" /> },
  { name: 'MongoDB', category: 'Databases & Vector Search', icon: <SiMongodb size={ICON_SIZE} color="#47A248" /> },
  { name: 'Redis', category: 'Databases & Vector Search', icon: <SiRedis size={ICON_SIZE} color="#FF4438" /> },
  { name: 'Qdrant', category: 'Databases & Vector Search', icon: <SiQdrant size={ICON_SIZE} color="#DC244C" /> },
  { name: 'FAISS', category: 'Databases & Vector Search', icon: <SiMeta size={ICON_SIZE} color="#0467DF" /> },

  // AI & MACHINE LEARNING
  { name: 'PyTorch', category: 'AI & Machine Learning', icon: <SiPytorch size={ICON_SIZE} color="#EE4C2C" /> },
  { name: 'TensorFlow', category: 'AI & Machine Learning', icon: <SiTensorflow size={ICON_SIZE} color="#FF6F00" /> },
  { name: 'Keras', category: 'AI & Machine Learning', icon: <SiKeras size={ICON_SIZE} color="#D00000" /> },
  { name: 'XGBoost', category: 'AI & Machine Learning', icon: <TrendingUp size={ICON_SIZE} color="#189FDD" /> },
  { name: 'CatBoost', category: 'AI & Machine Learning', icon: <Sparkles size={ICON_SIZE} color="#F59E0B" /> },
  { name: 'Random Forest', category: 'AI & Machine Learning', icon: <Trees size={ICON_SIZE} color="#22C55E" /> },
  { name: 'Pandas', category: 'AI & Machine Learning', icon: <SiPandas size={ICON_SIZE} color="#8B5CF6" /> },
  { name: 'OpenCV', category: 'AI & Machine Learning', icon: <SiOpencv size={ICON_SIZE} color="#5C3EE8" /> },
  { name: 'YOLOv8', category: 'AI & Machine Learning', icon: <Crosshair size={ICON_SIZE} color="#0EA5E9" /> },
  { name: 'MobileNetV2', category: 'AI & Machine Learning', icon: <Smartphone size={ICON_SIZE} color="#FF6F00" /> },
  { name: 'ResNet50', category: 'AI & Machine Learning', icon: <Layers size={ICON_SIZE} color="#14B8A6" /> },
  { name: 'Sentence Transformers', category: 'AI & Machine Learning', icon: <SiHuggingface size={ICON_SIZE} color="#FFD21E" /> },

  // GENERATIVE AI & LLM DEVELOPMENT
  { name: 'Ollama', category: 'Generative AI & LLMs', icon: <SiOllama size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'LM Studio', category: 'Generative AI & LLMs', icon: <BrainCircuit size={ICON_SIZE} color="#6366F1" /> },
  { name: 'LangGraph', category: 'Generative AI & LLMs', icon: <SiLangchain size={ICON_SIZE} color="#10B981" /> },
  { name: 'Qwen', category: 'Generative AI & LLMs', icon: <SiAlibabacloud size={ICON_SIZE} color="#FF6A00" /> },
  { name: 'Gemma', category: 'Generative AI & LLMs', icon: <SiGooglegemini size={ICON_SIZE} color="#4285F4" /> },
  { name: 'RAG', category: 'Generative AI & LLMs', icon: <BookOpenCheck size={ICON_SIZE} color="#0EA5E9" /> },
  { name: 'AI Agents', category: 'Generative AI & LLMs', icon: <Bot size={ICON_SIZE} color="#8B5CF6" /> },
  { name: 'Vector Embeddings', category: 'Generative AI & LLMs', icon: <Network size={ICON_SIZE} color="#EC4899" /> },
  { name: 'Semantic Search', category: 'Generative AI & LLMs', icon: <SearchCode size={ICON_SIZE} color="#14B8A6" /> },
  { name: 'Prompt Engineering', category: 'Generative AI & LLMs', icon: <Terminal size={ICON_SIZE} color="#F59E0B" /> },

  // AI-POWERED DEVELOPMENT TOOLS
  { name: 'ChatGPT', category: 'AI Dev Tools', icon: <OpenAILogo color="#10A37F" /> },
  { name: 'Claude', category: 'AI Dev Tools', icon: <SiAnthropic size={ICON_SIZE} color="#D97757" /> },
  { name: 'Gemini', category: 'AI Dev Tools', icon: <SiGooglegemini size={ICON_SIZE} color="#4E86F7" /> },
  { name: 'Codex', category: 'AI Dev Tools', icon: <OpenAILogo color="#0EA5E9" /> },
  { name: 'Google Antigravity', category: 'AI Dev Tools', icon: <GoogleColorLogo /> },
  { name: 'Google Stitch', category: 'AI Dev Tools', icon: <Wand2 size={ICON_SIZE} color="#4285F4" /> },
  { name: 'Google AI Studio', category: 'AI Dev Tools', icon: <SiGooglegemini size={ICON_SIZE} color="#34A853" /> },
  { name: 'Lovable', category: 'AI Dev Tools', icon: <HeartHandshake size={ICON_SIZE} color="#FF4D6D" /> },
  { name: 'Bolt.new', category: 'AI Dev Tools', icon: <Zap size={ICON_SIZE} color="#1488FC" /> },

  // UI/UX & PRODUCT DESIGN
  { name: 'Figma', category: 'UI/UX & Product Design', icon: <FigmaColorLogo /> },
  { name: 'Notion', category: 'UI/UX & Product Design', icon: <SiNotion size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'Wireframing', category: 'UI/UX & Product Design', icon: <LayoutTemplate size={ICON_SIZE} color="#6366F1" /> },
  { name: 'Prototyping', category: 'UI/UX & Product Design', icon: <MousePointerClick size={ICON_SIZE} color="#F97316" /> },
  { name: 'Design Systems', category: 'UI/UX & Product Design', icon: <Component size={ICON_SIZE} color="#EC4899" /> },
  { name: 'Information Architecture', category: 'UI/UX & Product Design', icon: <GitFork size={ICON_SIZE} color="#0EA5E9" /> },
  { name: 'User Research', category: 'UI/UX & Product Design', icon: <Users size={ICON_SIZE} color="#10B981" /> },
  { name: 'Interaction Design', category: 'UI/UX & Product Design', icon: <Sparkles size={ICON_SIZE} color="#A855F7" /> },

  // DESKTOP & MOBILE DEVELOPMENT
  { name: 'Tauri', category: 'Desktop & Mobile', icon: <SiTauri size={ICON_SIZE} color="#24C8DB" /> },
  { name: 'Flutter', category: 'Desktop & Mobile', icon: <SiFlutter size={ICON_SIZE} color="#02569B" /> },
  { name: 'Rust', category: 'Desktop & Mobile', icon: <SiRust size={ICON_SIZE} color="#CE422B" /> },

  // CYBERSECURITY
  { name: 'Kali Linux', category: 'Cybersecurity', icon: <SiKalilinux size={ICON_SIZE} color="#557C94" /> },
  { name: 'Nmap', category: 'Cybersecurity', icon: <Radar size={ICON_SIZE} color="#2563EB" /> },
  { name: 'Nessus', category: 'Cybersecurity', icon: <ShieldAlert size={ICON_SIZE} color="#00A5B5" /> },
  { name: 'Shodan', category: 'Cybersecurity', icon: <Globe size={ICON_SIZE} color="#EF4444" /> },
  { name: 'Subfinder', category: 'Cybersecurity', icon: <Search size={ICON_SIZE} color="#0EA5E9" /> },
  { name: 'Gobuster', category: 'Cybersecurity', icon: <FolderSearch size={ICON_SIZE} color="#F59E0B" /> },
  { name: 'VirusTotal', category: 'Cybersecurity', icon: <SiVirustotal size={ICON_SIZE} color="#394EFF" /> },
  { name: 'Google Safe Browsing', category: 'Cybersecurity', icon: <ShieldCheck size={ICON_SIZE} color="#34A853" /> },
  { name: 'PhishTank', category: 'Cybersecurity', icon: <Fish size={ICON_SIZE} color="#F97316" /> },
  { name: 'Web Crypto API', category: 'Cybersecurity', icon: <KeyRound size={ICON_SIZE} color="#EAB308" /> },

  // CLOUD & DEPLOYMENT
  { name: 'Vercel', category: 'Cloud & Deployment', icon: <SiVercel size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'Render', category: 'Cloud & Deployment', icon: <SiRender size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'Railway', category: 'Cloud & Deployment', icon: <SiRailway size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'Netlify', category: 'Cloud & Deployment', icon: <SiNetlify size={ICON_SIZE} color="#00C7B7" /> },
  { name: 'Oracle Cloud', category: 'Cloud & Deployment', icon: <OracleCloudLogo /> },
  { name: 'Cloudflare', category: 'Cloud & Deployment', icon: <SiCloudflare size={ICON_SIZE} color="#F38020" /> },
  { name: 'Ubuntu', category: 'Cloud & Deployment', icon: <SiUbuntu size={ICON_SIZE} color="#E95420" /> },
  { name: 'Namecheap', category: 'Cloud & Deployment', icon: <SiNamecheap size={ICON_SIZE} color="#DE3723" /> },

  // AUTHENTICATION
  { name: 'Firebase Authentication', category: 'Authentication', icon: <SiFirebase size={ICON_SIZE} color="#FFA000" /> },
  { name: 'Google OAuth', category: 'Authentication', icon: <GoogleColorLogo /> },

  // DOCUMENT PROCESSING & AUTOMATION
  { name: 'Tesseract OCR', category: 'Document Processing', icon: <ScanText size={ICON_SIZE} color="#4285F4" /> },
  { name: 'PyMuPDF', category: 'Document Processing', icon: <FileText size={ICON_SIZE} color="#22C55E" /> },
  { name: 'ReportLab', category: 'Document Processing', icon: <FileCode2 size={ICON_SIZE} color="#E11D48" /> },
  { name: 'OpenPyXL', category: 'Document Processing', icon: <FileSpreadsheet size={ICON_SIZE} color="#10B981" /> },
  { name: 'PDF Generation', category: 'Document Processing', icon: <FileCheck2 size={ICON_SIZE} color="#EF4444" /> },
  { name: 'QR Code Generation', category: 'Document Processing', icon: <QrCode size={ICON_SIZE} className="text-[var(--text-primary)]" /> },

  // DEVELOPMENT & PRODUCTIVITY TOOLS
  { name: 'Git', category: 'Dev & Productivity', icon: <SiGit size={ICON_SIZE} color="#F05032" /> },
  { name: 'GitHub', category: 'Dev & Productivity', icon: <SiGithub size={ICON_SIZE} className="text-[var(--text-primary)]" /> },
  { name: 'Postman', category: 'Dev & Productivity', icon: <SiPostman size={ICON_SIZE} color="#FF6C37" /> },
  { name: 'Swagger UI', category: 'Dev & Productivity', icon: <SiSwagger size={ICON_SIZE} color="#85EA2D" /> },
  { name: 'Kaggle', category: 'Dev & Productivity', icon: <SiKaggle size={ICON_SIZE} color="#20BEFF" /> },
  { name: 'npm', category: 'Dev & Productivity', icon: <SiNpm size={ICON_SIZE} color="#CB3837" /> },
  { name: 'pip', category: 'Dev & Productivity', icon: <SiPython size={ICON_SIZE} color="#FFD43B" /> },
  { name: 'Telegram Bot API', category: 'Dev & Productivity', icon: <SiTelegram size={ICON_SIZE} color="#26A5E4" /> },
  { name: 'SSH', category: 'Dev & Productivity', icon: <SiGnubash size={ICON_SIZE} color="#4EAA25" /> },
  { name: 'tmux', category: 'Dev & Productivity', icon: <SiTmux size={ICON_SIZE} color="#1BB91F" /> },
];
