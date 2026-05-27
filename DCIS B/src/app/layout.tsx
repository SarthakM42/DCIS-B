import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DEV LAB — Know Your Real Developer Level',
  description: 'AI-powered audit of your GitHub, projects, and real coding ability.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
