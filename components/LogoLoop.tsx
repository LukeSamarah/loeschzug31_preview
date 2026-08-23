'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import './LogoLoop.css'

type LogoItem =
  | { node: ReactNode; title?: string; href?: string; ariaLabel?: string }
  | { src: string; alt?: string; title?: string; href?: string }

type Props = {
  logos: LogoItem[]
  speed?: number
  direction?: 'left' | 'right'
  logoHeight?: number
  gap?: number
  pauseOnHover?: boolean
  hoverSpeed?: number
  scaleOnHover?: boolean
  fadeOut?: boolean
  fadeOutColor?: string
  ariaLabel?: string
  className?: string
}

const toCssLength = (value: number) => `${value}px`

export default function LogoLoop({
  logos,
  speed = 90,
  direction = 'left',
  logoHeight = 48,
  gap = 48,
  pauseOnHover = true,
  hoverSpeed,
  scaleOnHover = true,
  fadeOut = true,
  fadeOutColor = '#191a19',
  ariaLabel = 'Partner und Sponsoren',
  className,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const seqRef = useRef<HTMLUListElement>(null)
  const offsetRef = useRef(0)
  const velocityRef = useRef(0)
  const frameRef = useRef(0)
  const lastRef = useRef<number | null>(null)
  const hoverRef = useRef(false)

  const [seqWidth, setSeqWidth] = useState(0)
  const [copyCount, setCopyCount] = useState(2)

  const targetSpeed = useMemo(() => Math.abs(speed) * (direction === 'left' ? 1 : -1), [speed, direction])

  const measure = useCallback(() => {
    const container = containerRef.current
    const seq = seqRef.current
    if (!container || !seq) return
    const containerWidth = container.clientWidth
    const width = seq.getBoundingClientRect().width
    if (width > 0) {
      setSeqWidth(Math.ceil(width))
      const copies = Math.ceil(containerWidth / width) + 2
      setCopyCount(Math.max(2, copies))
    }
  }, [])

  useEffect(() => {
    measure()
    const container = containerRef.current
    const seq = seqRef.current
    if (!container || !seq || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => measure())
    ro.observe(container)
    ro.observe(seq)
    return () => ro.disconnect()
  }, [measure, logos, gap, logoHeight])

  useEffect(() => {
    if (typeof document === 'undefined') return
    const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts
    if (fonts?.ready) fonts.ready.then(measure).catch(() => {})
  }, [measure])

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || seqWidth === 0) return

    const animate = (now: number) => {
      if (lastRef.current === null) lastRef.current = now
      const delta = Math.max(0, now - lastRef.current) / 1000
      lastRef.current = now

      const hoverTarget =
        hoverRef.current && pauseOnHover
          ? hoverSpeed === undefined
            ? 0
            : Math.abs(hoverSpeed) * (direction === 'left' ? 1 : -1)
          : targetSpeed

      const ease = 1 - Math.exp(-delta / 0.25)
      velocityRef.current += (hoverTarget - velocityRef.current) * ease

      let next = offsetRef.current + velocityRef.current * delta
      next = ((next % seqWidth) + seqWidth) % seqWidth
      offsetRef.current = next

      const seq = seqRef.current
      if (seq) seq.parentElement!.style.transform = `translate3d(${-next}px, 0, 0)`

      frameRef.current = requestAnimationFrame(animate)
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(frameRef.current)
      lastRef.current = null
    }
  }, [seqWidth, targetSpeed, hoverSpeed, pauseOnHover, direction])

  const renderLogo = (item: LogoItem, key: string) => {
    const isNode = 'node' in item
    const content = isNode ? (
      <span className="logoloop__node" aria-hidden={!!item.title}>
        {item.node}
      </span>
    ) : (
      <img
        src={item.src || '/placeholder.svg'}
        alt={item.alt ?? ''}
        title={item.title}
        style={{ height: toCssLength(logoHeight) }}
        loading="lazy"
        draggable={false}
      />
    )
    const inner = item.href ? (
      <a className="logoloop__link" href={item.href} target="_blank" rel="noreferrer noopener">
        {content}
      </a>
    ) : (
      content
    )
    return (
      <li className="logoloop__item" style={{ marginRight: toCssLength(gap) }} key={key} role="listitem">
        {inner}
      </li>
    )
  }

  const lists = useMemo(
    () =>
      Array.from({ length: copyCount }, (_, copyIndex) => (
        <ul
          className="logoloop__list"
          key={`copy-${copyIndex}`}
          ref={copyIndex === 0 ? seqRef : undefined}
          aria-hidden={copyIndex > 0}
          role="list"
        >
          {logos.map((item, i) => renderLogo(item, `${copyIndex}-${i}`))}
        </ul>
      )),
    [copyCount, logos, gap, logoHeight],
  )

  return (
    <div
      ref={containerRef}
      className={`logoloop${fadeOut ? ' logoloop--fade' : ''}${scaleOnHover ? ' logoloop--scale' : ''}${className ? ` ${className}` : ''}`}
      style={
        {
          '--logoloop-fade-color': fadeOutColor,
          '--logoloop-height': toCssLength(logoHeight),
        } as React.CSSProperties
      }
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => (hoverRef.current = true)}
      onMouseLeave={() => (hoverRef.current = false)}
    >
      <div className="logoloop__track">{lists}</div>
    </div>
  )
}
