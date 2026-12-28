import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', paddingTop: '8rem' }}>
      <p className="font-display text-6xl gold-text font-light">404</p>
      <p style={{ color: 'rgba(245,240,232,0.5)' }}>Page not found.</p>
      <Link href="/" className="btn-outline">Back to Home</Link>
    </div>
  )
}
