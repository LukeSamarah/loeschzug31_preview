'use client'

import { useEffect, useRef } from 'react'
import './LogoLoop.css'

type LogoLoopProps = { logos: { src: string; alt: string }[]; speed?: number; logoHeight?: number }

export default function LogoLoop({ logos, speed = 28, logoHeight = 58 }: LogoLoopProps) {
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => { const node = track.current; if (!node) return; let x = 0; let frame = 0; const tick = () => { x -= speed / 60; if (Math.abs(x) >= node.scrollWidth / 2) x = 0; node.style.transform = `translateX(${x}px)`; frame = requestAnimationFrame(tick) }; frame = requestAnimationFrame(tick); return () => cancelAnimationFrame(frame) }, [speed])
  return <div className="logo-loop" aria-label="Feuerwehr und Jubiläumsimpressionen"><div ref={track} className="logo-loop-track">{[...logos, ...logos].map((logo, i) => <img key={`${logo.src}-${i}`} src={logo.src} alt={logo.alt} style={{ height: logoHeight }} />)}</div></div>
}
