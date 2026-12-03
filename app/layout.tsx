import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Source_Serif_4 } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const serif = Source_Serif_4({ subsets: ['latin'], variable: '--font-source-serif' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: 'Brandon | Business Analyst & Product Owner Portfolio | Austin, TX',
  description: 'Portfolio of an Austin, Texas business and systems analyst and hands-on builder. Projects in business analysis, workflow improvement, product development, solution design, cybersecurity and self-hosted systems.',
}
export const viewport: Viewport = { themeColor: '#0B0D12', colorScheme: 'dark light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${inter.variable} ${serif.variable} ${mono.variable} font-sans antialiased`}>{children}</body></html>
}
