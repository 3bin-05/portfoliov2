import { useEffect, useRef, useState } from 'react';

interface StackBeltProps {
  playType: () => void;
}

interface TechItem {
  name: string;
  logo: string;
  darkInvert?: boolean;
}

const TECH_STACK: TechItem[] = [
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'C', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
  { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'LaTeX', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/latex/latex-original.svg', darkInvert: true },
  { name: 'Ollama', logo: 'https://cdn.simpleicons.org/ollama', darkInvert: true },
  { name: 'LM Studio', logo: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/lmstudio.svg', darkInvert: true },
  { name: 'LangGraph', logo: 'https://cdn.simpleicons.org/langgraph' },
  { name: 'Qwen', logo: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/qwen-color.svg' },
  { name: 'Gemma', logo: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/gemma-color.svg' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg', darkInvert: true },
  { name: 'Vite', logo: 'https://vite.dev/logo.svg' },
  { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
  { name: 'Material UI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg' },
  { name: 'Framer Motion', logo: 'https://cdn.simpleicons.org/framer' },
  { name: 'Konva.js', logo: 'https://konvajs.org/img/icon.png' },
  { name: 'FastAPI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
  { name: 'Flask', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg', darkInvert: true },
  { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Socket.IO', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg', darkInvert: true },
  { name: 'Swagger', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg' },
  { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
  { name: 'Firestore', logo: 'https://api.iconify.design/vscode-icons/file-type-firestore.svg' },
  { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'Qdrant', logo: 'https://qdrant.tech/brand-kit/brand-assets/logo/qdrant-brandmark-primary.svg' },
  { name: 'PyTorch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
  { name: 'TensorFlow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
  { name: 'Keras', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg' },
  { name: 'XGBoost', logo: 'https://xgboost.ai/images/logo/xgboost-logo.svg' },
  { name: 'CatBoost', logo: 'https://storage.mds.yandex.net/get-devtools-opensource/250854/catboost-logo.png' },
  { name: 'Pandas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg' },
  { name: 'OpenCV', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg' },
  { name: 'YOLOv8', logo: 'https://raw.githubusercontent.com/ultralytics/assets/main/logo/Ultralytics_Logotype_Original.svg' },
];

const MARQUEE_ITEMS = [...TECH_STACK, ...TECH_STACK];

export function StackBelt({ playType }: StackBeltProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let inView = true;
    const sync = () => setIsActive(inView && document.visibilityState === 'visible');

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        sync();
      },
      { rootMargin: '120px 0px', threshold: 0 }
    );
    observer.observe(el);
    document.addEventListener('visibilitychange', sync);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-20 px-6 md:px-12 border-t border-[var(--border-color)] relative z-10 bg-[var(--bg-primary)] overflow-hidden"
    >
      {/* Small Section Header */}
      <div className="max-w-7xl mx-auto mb-12 text-left">
        <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] m-0">
          Tools & Ecosystem
        </h2>
        <h3 className="font-serif text-2xl md:text-3xl font-light text-[var(--text-primary)] mt-1">
          Things I Build With
        </h3>
      </div>

      {/* Single Looping Row */}
      <div className="relative flex w-full overflow-hidden py-2">
        {/* Gradient Fades on edges */}
        <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        <div
          style={{ animationPlayState: isActive ? 'running' : 'paused' }}
          className="flex w-max items-center gap-12 pr-12 md:gap-14 md:pr-14 shrink-0 animate-[marquee_70s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {MARQUEE_ITEMS.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              onMouseEnter={playType}
              className="group flex flex-col items-center justify-center gap-3.5 shrink-0 cursor-pointer select-none px-1 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center shrink-0">
                <img
                  src={item.logo}
                  alt={item.name}
                  width={56}
                  height={56}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`w-12 h-12 md:w-14 md:h-14 object-contain transition-transform duration-200 group-hover:scale-110 ${
                    item.darkInvert ? 'logo-invert-dark' : ''
                  }`}
                />
              </div>
              <span className="text-sm md:text-base font-mono tracking-wide text-[var(--text-primary)] group-hover:text-[var(--color-accent)] transition-colors whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
