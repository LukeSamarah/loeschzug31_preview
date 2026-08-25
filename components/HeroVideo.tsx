'use client'

import { useEffect, useRef } from 'react'

type HeroVideoProps = {
  src: string
  /** Startzeit in Sekunden – die ersten Sekunden werden übersprungen */
  startAt?: number
}

export default function HeroVideo({ src, startAt = 20 }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const seekToStart = () => {
      if (video.duration && startAt < video.duration) {
        video.currentTime = startAt
      }
    }

    // Beim Laden der Metadaten an die Startzeit springen und abspielen
    const handleLoaded = () => {
      seekToStart()
      video.play().catch(() => {})
    }

    // Am Ende nicht zu 0, sondern zurück zur Startzeit loopen
    const handleEnded = () => {
      seekToStart()
      video.play().catch(() => {})
    }

    video.addEventListener('loadedmetadata', handleLoaded)
    video.addEventListener('ended', handleEnded)

    // Falls Metadaten bereits vorhanden sind
    if (video.readyState >= 1) handleLoaded()

    return () => {
      video.removeEventListener('loadedmetadata', handleLoaded)
      video.removeEventListener('ended', handleEnded)
    }
  }, [startAt])

  return (
    <div className="hero-video-wrap" aria-hidden="true">
      <video
        ref={videoRef}
        className="hero-video"
        src={src}
        muted
        autoPlay
        playsInline
        preload="auto"
      />
      <div className="hero-video-overlay" />
    </div>
  )
}
