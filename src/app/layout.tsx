import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'
import { LayoutDashboard, FileText, CheckSquare, List, MessageSquare, Settings } from 'lucide-react';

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
            <Link href="/" className="animate-fade-in-up delay-100"><LayoutDashboard size={18} /> Dashboard</Link>
            <Link href="/updates" className="animate-fade-in-up delay-200"><FileText size={18} /> Legal Updates</Link>
            <Link href="/actions" className="animate-fade-in-up delay-300"><CheckSquare size={18} /> Compliance Actions</Link>
            <Link href="/audit" className="animate-fade-in-up delay-400"><List size={18} /> Audit Logs</Link>
            <Link href="/chatbot" className="animate-fade-in-up delay-500"><MessageSquare size={18} /> AI Chatbot</Link>
            <Link href="/settings" className="animate-fade-in-up delay-500"><Settings size={18} /> Settings</Link>
          </aside>
          <div className="main-content">
            <header className="top-navbar">
              <h1>Dashboard</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="status-dot"></span>
                <span style={{ fontSize: '13px', color: 'var(--green)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>System Active</span>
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
