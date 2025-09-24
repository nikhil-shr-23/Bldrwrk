import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tranquen - Workflow Automation',
  description: 'Build powerful workflows with visual automation',
  keywords: ['workflow', 'automation', 'n8n', 'integration'],
  authors: [{ name: 'Tranquen Team' }],
  creator: 'Tranquen',
  publisher: 'Tranquen',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://tranquen.com',
    title: 'Tranquen - Workflow Automation',
    description: 'Build powerful workflows with visual automation',
    siteName: 'Tranquen',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tranquen - Workflow Automation',
    description: 'Build powerful workflows with visual automation',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </body>
    </html>
  )
}
