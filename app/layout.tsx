import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Startup Metric Alert Engine — Get instant alerts when key startup metrics drop',
  description: 'Monitors critical startup KPIs across multiple tools and sends intelligent alerts when metrics deviate from expected patterns. Built for founders, growth managers, and early-stage CTOs.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e3a06a79-2825-42dc-a44e-bdd56c518308"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
