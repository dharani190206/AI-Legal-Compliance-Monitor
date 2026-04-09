import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'AI Legal Compliance Monitor',
  description: 'Track and analyze Indian legal updates',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="dashboard-layout">
          <aside className="sidebar">
            <h2>Compliance AI</h2>
            <Link href="/">Dashboard</Link>
            <Link href="/updates">Legal Updates</Link>
            <Link href="/actions">Compliance Actions</Link>
            <Link href="/audit">Audit Logs</Link>
            <Link href="/chatbot">AI Chatbot</Link>
            <Link href="/settings">Settings</Link>
          </aside>
          <div className="main-content">
            <header className="top-navbar">
              <h1>Dashboard</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ fontSize: '14px', color: 'var(--green)', fontWeight: 600 }}>● System Active</span>
              </div>
            </header>
            <main className="page-content">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
