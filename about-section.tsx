import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Transformation Zone | Premium Gym in Lucknow',
  description: "Lucknow's fastest growing gym with expert trainers, premium equipment & real results. Transform your body, build your confidence at Transformation Zone.",
  keywords: ['gym', 'fitness', 'Lucknow', 'personal training', 'weight loss', 'muscle gain', 'transformation'],
  authors: [{ name: 'Transformation Zone' }],
  openGraph: {
    title: 'Transformation Zone | Premium Gym in Lucknow',
    description: "Lucknow's fastest growing gym with expert trainers, premium equipment & real results.",
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#FF4D00',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
