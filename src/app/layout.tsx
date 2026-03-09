import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vatsal Varshney | AI/ML Engineer',
  description: 'Building intelligent systems, automation platforms, and deep learning models. AI Engineer and Chief Developer Officer at Skillkug.',
  keywords: ['AI', 'Machine Learning', 'Deep Learning', 'AI Engineer', 'Portfolio', 'Vatsal Varshney'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased neural-bg min-h-screen">
        {children}
      </body>
    </html>
  )
}

