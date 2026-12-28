import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../src/index.css'
import Navbar from '../src/components/Navbar'
import Footer from '../src/components/Footer'
import ClientShell from '../src/components/ClientShell'

export const metadata: Metadata = {
  title: 'Sun Real Estate | Luxury Living in Dhaka, Bangladesh',
  description:
    'Sun Real Estate – Premium real estate developer crafting extraordinary luxury homes and commercial developments across Dhaka, Bangladesh. Explore our signature projects in Gulshan, Banani, and beyond.',
  keywords:
    'Sun Real Estate, luxury apartments Dhaka, premium properties Bangladesh, Gulshan apartments, Banani real estate, luxury developer Dhaka',
  openGraph: {
    title: 'Sun Real Estate | Luxury Living in Dhaka',
    description: 'Where ambition meets earth. Premium real estate developer in Dhaka, Bangladesh.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body style={{ background: '#0f0f0d' }}>
        <div className="grain" />
        <Navbar />
        <main style={{ minHeight: '100vh' }}>{children}</main>
        <Footer />
        <ClientShell />
      </body>
    </html>
  )
}
