import React from 'react'
import Logo from './shared/Logo'
import Button from './shared/Button'

export default function Navbar() {
  return (
    <header className="bg-white/60 backdrop-blur sticky top-0 z-40 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Logo />
          <span className="font-semibold text-lg">NovaScale</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-700">
          <a href="#services" className="hover:text-slate-900 transition">Services</a>
          <a href="#how" className="hover:text-slate-900 transition">How it works</a>
          <a href="#testimonials" className="hover:text-slate-900 transition">Testimonials</a>
          <a href="#contact" className="hover:text-slate-900 transition">Contact</a>
          <Button href="#contact" variant="primary">Get Free Consultation</Button>
        </nav>

        <div className="md:hidden">
          <Button href="#contact" variant="primary" small>Get Free Consultation</Button>
        </div>
      </div>
    </header>
  )
}