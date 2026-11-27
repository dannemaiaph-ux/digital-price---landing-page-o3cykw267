import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

/** Logo DIGITAL PRICE em SVG — nítido em qualquer tela, sem depender de arquivo. */
export function Logo({ height = 42 }: { height?: number }) {
  return (
    <svg
      viewBox="0 0 220 48"
      role="img"
      aria-label="Digital Price"
      style={{ height, width: 'auto', display: 'block' }}
    >
      <rect x="0" y="4" width="40" height="40" rx="11" fill="#C6F24E" />
      <path
        d="M13.4 14.5h8.1c6.2 0 10.2 3.9 10.2 9.5s-4 9.5-10.2 9.5h-8.1V14.5Zm5.6 4.6v9.8h2.4c3.2 0 5.2-1.9 5.2-4.9s-2-4.9-5.2-4.9h-2.4Z"
        fill="#08090A"
      />
      <text
        x="52"
        y="24"
        fontFamily="Bricolage Grotesque, Inter, sans-serif"
        fontSize="19"
        fontWeight="800"
        letterSpacing="-0.6"
        fill="#F4F4EF"
      >
        DIGITAL
      </text>
      <text
        x="132"
        y="24"
        fontFamily="Bricolage Grotesque, Inter, sans-serif"
        fontSize="19"
        fontWeight="400"
        letterSpacing="-0.6"
        fill="#C6F24E"
      >
        PRICE
      </text>
      <text
        x="52"
        y="39"
        fontFamily="Inter, sans-serif"
        fontSize="8.4"
        fontWeight="600"
        letterSpacing="2.1"
        fill="#71787E"
      >
        PERFORMANCE &amp; TRÁFEGO
      </text>
    </svg>
  )
}

type RevealProps = {
  children: ReactNode
  delay?: 0 | 2 | 3
  className?: string
  style?: React.CSSProperties
}

/** Revela o bloco ao entrar na tela — só opacity/transform, curto, e respeita
 *  quem pediu menos movimento no sistema. */
export function Reveal({ children, delay = 0, className = '', style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSeen(true)
      return
    }
    if (!('IntersectionObserver' in window)) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true)
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-rv={delay ? String(delay) : undefined}
      className={`${className} ${seen ? 'in' : ''}`.trim()}
      style={style}
    >
      {children}
    </div>
  )
}
