'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './TextLoop.css'

type TextLoopProps = { text?: string; speed?: number; color?: string; ribbonColor?: string; className?: string }

export default function TextLoop({ text = 'LÖSCHZUG 31 · 125 JAHRE · DÜRWIß', speed = 35, color = '#ffffff', ribbonColor = '#d9281d', className = '' }: TextLoopProps) {
  const track = useRef<HTMLDivElement>(null)
  const repeatedText = `${text}　✦　`.repeat(8)
  useEffect(() => { if (!track.current) return; const tween = gsap.to(track.current, { xPercent: -50, duration: speed, ease: 'none', repeat: -1 }); return () => tween.kill() }, [speed])
  return <div className={`text-loop ${className}`} aria-label={text}><div ref={track} className="text-loop-track" style={{ color, backgroundColor: ribbonColor }}><span>{repeatedText}</span><span aria-hidden="true">{repeatedText}</span></div></div>
}
