'use client'

import { useEffect, useRef, useState } from 'react'
import './LogoLoop.css'

type Logo = { src: string; alt: string }
type Props = { logos: Logo[]; speed?: number; logoHeight?: number; gap?: number; pauseOnHover?: boolean }

export default function LogoLoop({ logos, speed = 80, logoHeight = 48, gap = 40, pauseOnHover = true }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    const viewport = viewportRef.current
    if (!track || !viewport) return
    let offset = 0
    let last = performance.now()
    let frame = 0
    const animate = (now: number) => {
      const delta = Math.min(64, now - last) / 1000
      last = now
      if (!paused) {
        offset += speed * delta
        const halfWidth = track.scrollWidth / 2
        if (halfWidth > 0 && offset >= halfWidth) offset -= halfWidth
        track.style.transform = `translate3d(${-offset}px, 0, 0)`
      }
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [paused, speed, logos.length])

  const items = [...logos, ...logos]
  return (
    <div
      ref={viewportRef}
      className="logoloop"
      role="region"
      aria-label="Feuerwehr und Jubiläumslogos"
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
    >
      <div ref={trackRef} className="logoloop__track">
        {items.map((logo, index) => (
          <div className="logoloop__item" key={`${logo.src}-${index}`} style={{ marginRight: gap }}>
            <img src={logo.src} alt={logo.alt} style={{ height: logoHeight }} loading="lazy" draggable={false} />
          </div>
        ))}
      </div>
    </div>
  )
}
