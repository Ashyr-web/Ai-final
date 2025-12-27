import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white font-bold">NS</div>
            <div>
              <div className="font-semibold">NovaScale</div>
              <div className="text-sm text-indigo-200">AI-powered IT Outsourcing</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-indigo-200 max-w-xs">AI-driven development, transparent pricing, and fast delivery for startups and small businesses.</p>
        </div>

        <div>
          <div className="font-semibold">Services</div>
          <ul className="mt-3 text-sm space-y-2 text-indigo-200">
            <li>Web Development</li>
            <li>AI & Automation</li>
            <li>Mobile Apps</li>
            <li>Dedicated Teams</li>
          </ul>
        </div>

        <div>
          <div className="font-semibold">Contact</div>
          <ul className="mt-3 text-sm space-y-2 text-indigo-200">
            <li>Email: hello@novascale.ai</li>
            <li>Phone: +1 (555) 123-4567</li>
            <li>Location: Remote • US & EU teams</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between text-sm text-indigo-200">
          <div>© {new Date().getFullYear()} NovaScale. All rights reserved.</div>
          <div>Transparent pricing • Startup-friendly</div>
        </div>
      </div>
    </footer>
  )
}