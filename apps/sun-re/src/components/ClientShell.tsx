'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ClientShell() {
  const pathname = usePathname()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    ScrollTrigger.refresh()
  }, [pathname])

  useEffect(() => {
    const btn = document.getElementById('back-top')
    if (!btn) return
    const handler = () => {
      if (window.scrollY > 500) {
        btn.style.opacity = '1'
        btn.style.transform = 'translateY(0)'
        btn.style.pointerEvents = 'auto'
      } else {
        btn.style.opacity = '0'
        btn.style.transform = 'translateY(16px)'
        btn.style.pointerEvents = 'none'
      }
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <button
      id="back-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        zIndex: 50,
        width: '2.75rem',
        height: '2.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg,var(--gold-mid),var(--gold))',
        border: '1px solid var(--gold)',
        color: '#0f0f0d',
        opacity: 0,
        transform: 'translateY(16px)',
        pointerEvents: 'none',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
        boxShadow: '0 4px 20px rgba(200,137,26,0.35)',
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  )
}
