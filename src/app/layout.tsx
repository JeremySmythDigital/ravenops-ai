import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Raven Ops',
  description: 'AI-Powered Business Operations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}