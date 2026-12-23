import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react"
import card1_320Avif from "@/assets/about_card/opt/card-1-320.avif"
import card1_640Avif from "@/assets/about_card/opt/card-1-640.avif"
import card1_320Webp from "@/assets/about_card/opt/card-1-320.webp"
import card1_640Webp from "@/assets/about_card/opt/card-1-640.webp"

import card2_320Avif from "@/assets/about_card/opt/card-2-320.avif"
import card2_640Avif from "@/assets/about_card/opt/card-2-640.avif"
import card2_320Webp from "@/assets/about_card/opt/card-2-320.webp"
import card2_640Webp from "@/assets/about_card/opt/card-2-640.webp"

import card3_320Avif from "@/assets/about_card/opt/card-3-320.avif"
import card3_640Avif from "@/assets/about_card/opt/card-3-640.avif"
import card3_320Webp from "@/assets/about_card/opt/card-3-320.webp"
import card3_640Webp from "@/assets/about_card/opt/card-3-640.webp"

import card4_320Avif from "@/assets/about_card/opt/card-4-320.avif"
import card4_640Avif from "@/assets/about_card/opt/card-4-640.avif"
import card4_320Webp from "@/assets/about_card/opt/card-4-320.webp"
import card4_640Webp from "@/assets/about_card/opt/card-4-640.webp"

import card5_320Avif from "@/assets/about_card/opt/card-5-320.avif"
import card5_640Avif from "@/assets/about_card/opt/card-5-640.avif"
import card5_320Webp from "@/assets/about_card/opt/card-5-320.webp"
import card5_640Webp from "@/assets/about_card/opt/card-5-640.webp"

import card6_320Avif from "@/assets/about_card/opt/card-6-320.avif"
import card6_640Avif from "@/assets/about_card/opt/card-6-640.avif"
import card6_320Webp from "@/assets/about_card/opt/card-6-320.webp"
import card6_640Webp from "@/assets/about_card/opt/card-6-640.webp"

export type RolePhoto = {
  id: number
  title: string
  place: string
  year: string
  src: string
  avifSrcSet?: string
  webpSrcSet?: string
  tone: string
}

export const DEFAULT_ROLE_PHOTOS: RolePhoto[] = [
  {
    id: 1,
    title: "UI / UX Design",
    place: "Interfaces & Product Systems",
    year: "01",
    src: card1_640Webp,
    avifSrcSet: `${card1_320Avif} 320w, ${card1_640Avif} 640w`,
    webpSrcSet: `${card1_320Webp} 320w, ${card1_640Webp} 640w`,
    tone: "#dedbd7",
  },
  {
    id: 2,
    title: "DB Management",
    place: "PostgreSQL · Firebase",
    year: "02",
    src: card2_640Webp,
    avifSrcSet: `${card2_320Avif} 320w, ${card2_640Avif} 640w`,
    webpSrcSet: `${card2_320Webp} 320w, ${card2_640Webp} 640w`,
    tone: "#f2c966",
  },
  {
    id: 3,
    title: "Backend",
    place: "APIs · Auth · Server Logic",
    year: "03",
    src: card3_640Webp,
    avifSrcSet: `${card3_320Avif} 320w, ${card3_640Avif} 640w`,
    webpSrcSet: `${card3_320Webp} 320w, ${card3_640Webp} 640w`,
    tone: "#aeb8ce",
  },
  {
    id: 4,
    title: "AI Integration",
    place: "LLMs · RAG · Agents",
    year: "04",
    src: card4_640Webp,
    avifSrcSet: `${card4_320Avif} 320w, ${card4_640Avif} 640w`,
    webpSrcSet: `${card4_320Webp} 320w, ${card4_640Webp} 640w`,
    tone: "#8f799d",
  },
  {
    id: 5,
    title: "Pipelining",
    place: "Data & ML Workflows",
    year: "05",
    src: card5_640Webp,
    avifSrcSet: `${card5_320Avif} 320w, ${card5_640Avif} 640w`,
    webpSrcSet: `${card5_320Webp} 320w, ${card5_640Webp} 640w`,
    tone: "#e7dca5",
  },
  {
    id: 6,
    title: "Frontend",
    place: "React · TypeScript · Motion",
    year: "06",
    src: card6_640Webp,
    avifSrcSet: `${card6_320Avif} 320w, ${card6_640Avif} 640w`,
    webpSrcSet: `${card6_320Webp} 320w, ${card6_640Webp} 640w`,
    tone: "#d6cfc2",
  },
]

interface KineticPhotoStackProps {
  photos?: RolePhoto[]
  playClick?: () => void
  playType?: () => void
}

export function KineticPhotoStack({
  photos: initialPhotos = DEFAULT_ROLE_PHOTOS,
  playClick,
  playType,
}: KineticPhotoStackProps) {
  const [photos, setPhotos] = useState<RolePhoto[]>(initialPhotos)
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false })
  const [thrown, setThrown] = useState<"left" | "right" | null>(null)
  const start = useRef({ x: 0, y: 0 })
  const moved = useRef(false)

  const rotateDeck = (direction: "left" | "right") => {
    if (thrown) return
    playClick?.()
    setThrown(direction)
    window.setTimeout(() => {
      setPhotos((current) => [...current.slice(1), current[0]])
      setThrown(null)
      setDrag({ x: 0, y: 0, active: false })
    }, 340)
  }

  const pointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (thrown) return
    event.currentTarget.setPointerCapture(event.pointerId)
    start.current = { x: event.clientX, y: event.clientY }
    moved.current = false
    setDrag({ x: 0, y: 0, active: true })
  }

  const pointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag.active) return
    const x = event.clientX - start.current.x
    const y = event.clientY - start.current.y
    if (Math.abs(x) + Math.abs(y) > 7) moved.current = true
    setDrag({ x, y, active: true })
  }

  const pointerUp = () => {
    if (!drag.active) return
    if (Math.abs(drag.x) > 92) {
      rotateDeck(drag.x > 0 ? "right" : "left")
    } else {
      setDrag({ x: 0, y: 0, active: false })
      if (!moved.current) {
        rotateDeck("right")
      }
    }
  }

  return (
    <div className="kps-wrap">
      <style>{STYLES}</style>
      <div className="kps-deck" aria-live="polite">
        {[...photos].reverse().map((photo, reverseIndex) => {
          const index = photos.length - 1 - reverseIndex
          const isTop = index === 0
          const stackRotate = [-2.5, 2.2, -1.4, 3.5, -3, 1.8][index] ?? 0
          const topTransform = isTop
            ? `translate3d(${drag.x}px,${drag.y}px,0) rotate(${drag.x * 0.045}deg)`
            : undefined
          const style = {
            "--stack-x": `${index * 5}px`,
            "--stack-y": `${index * 5}px`,
            "--stack-r": `${stackRotate}deg`,
            "--card-tone": photo.tone,
            zIndex: photos.length - index,
            transform: topTransform,
          } as CSSProperties

          return (
            <button
              key={photo.id}
              type="button"
              aria-label={`Next role card: ${photo.title}`}
              className={`kps-card ${isTop ? "top" : ""} ${isTop && thrown ? `thrown-${thrown}` : ""}`}
              onMouseEnter={isTop ? playType : undefined}
              onPointerCancel={pointerUp}
              onPointerDown={isTop ? pointerDown : undefined}
              onPointerMove={isTop ? pointerMove : undefined}
              onPointerUp={isTop ? pointerUp : undefined}
              style={style}
            >
              <picture className="kps-img">
                {photo.avifSrcSet && (
                  <source
                    type="image/avif"
                    srcSet={photo.avifSrcSet}
                    sizes="(max-width: 660px) 260px, 310px"
                  />
                )}
                {photo.webpSrcSet && (
                  <source
                    type="image/webp"
                    srcSet={photo.webpSrcSet}
                    sizes="(max-width: 660px) 260px, 310px"
                  />
                )}
                <img
                  alt={photo.title}
                  className="kps-img"
                  draggable="false"
                  src={photo.src}
                  srcSet={photo.webpSrcSet}
                  sizes="(max-width: 660px) 260px, 310px"
                  width={310}
                  height={414}
                  loading={isTop ? "eager" : "lazy"}
                  decoding="async"
                />
              </picture>
              <span className="kps-shine" />
            </button>
          )
        })}
      </div>
    </div>
  )
}

const STYLES = `
.kps-wrap {
  --card: #f5f1e8;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px 28px 26px 12px;
  font-family: var(--font-sans), ui-sans-serif, system-ui, sans-serif;
  user-select: none;
}
.dark .kps-wrap {
  --card: #e8e3d9;
}
.kps-deck {
  position: relative;
  width: 310px;
  height: 414px;
  perspective: 1100px;
}
.kps-card {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--border-color, rgba(255, 255, 255, 0.12));
  border-radius: 12px;
  background: var(--card-tone, #141414);
  box-shadow: var(--shadow-lg, 0 16px 40px rgba(0, 0, 0, 0.28)), var(--shadow-sm, 0 2px 8px rgba(0, 0, 0, 0.16));
  transform: translate3d(var(--stack-x), var(--stack-y), 0) rotate(var(--stack-r));
  transform-origin: 50% 88%;
  transition: transform 0.48s cubic-bezier(0.2, 0.85, 0.25, 1), box-shadow 0.25s, filter 0.25s;
  cursor: pointer;
  touch-action: none;
  user-select: none;
}
.kps-card.top {
  cursor: grab;
}
.kps-card.top:active {
  cursor: grabbing;
  box-shadow: var(--shadow-lg, 0 24px 70px rgba(0, 0, 0, 0.38));
}
.kps-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  pointer-events: none;
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.kps-card:hover .kps-img {
  transform: scale(1.02);
}
.kps-shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 35%, rgba(255, 255, 255, 0.18) 47%, transparent 58%);
  transform: translateX(-120%);
  transition: transform 0.8s;
  pointer-events: none;
}
.kps-card:hover .kps-shine {
  transform: translateX(120%);
}
.kps-card.thrown-right {
  animation: kps-throw-right 0.34s ease-in forwards;
}
.kps-card.thrown-left {
  animation: kps-throw-left 0.34s ease-in forwards;
}
@keyframes kps-throw-right {
  0% { transform: translate3d(0, 0, 0) rotate(-2.5deg); opacity: 1; }
  45% { transform: translate3d(58%, 2px, 0) rotate(11deg); opacity: 1; }
  100% { transform: translate3d(18%, 20px, 0) rotate(3deg) scale(0.97); opacity: 0; }
}
@keyframes kps-throw-left {
  0% { transform: translate3d(0, 0, 0) rotate(-2.5deg); opacity: 1; }
  45% { transform: translate3d(-58%, 2px, 0) rotate(-11deg); opacity: 1; }
  100% { transform: translate3d(-18%, 20px, 0) rotate(-3deg) scale(0.97); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .kps-wrap * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
@media (max-width: 660px) {
  .kps-deck {
    width: 260px;
    height: 347px;
  }
}
`
