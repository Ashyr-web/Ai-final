import React from 'react'
import Button from './shared/Button'

export default function Hero() {
  return (
    <section className="pt-12 pb-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="inline-flex items-center text-sm px-3 py-1 rounded-full bg-sky-100 text-sky-800 w-max mb-4">AI-DRIVEN • FAST DELIVERY • TRANSPARENT PRICING</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            AI-powered IT outsourcing that scales your product—fast.
          </h1>
          <p className="mt-6 text-lg text-slate-700 max-w-xl">
            We combine AI-optimized workflows and senior engineering talent to deliver web, mobile, and automation solutions with transparent pricing and startup-friendly speed.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button href="#contact" variant="primary">Get Free Consultation</Button>
            <a href="#services" className="btn py-3 px-5 rounded-md bg-white border border-slate-100 text-slate-800 hover:bg-slate-50">See Our Services</a>
          </div>

          <div className="mt-8 flex items-center gap-6">
            <div className="flex items-center gap-4">
              <img src="/logos/company-alpha.svg" alt="Alpha" className="h-8" />
              <img src="/logos/company-beta.svg" alt="Beta Co." className="h-8" />
              <img src="/logos/company-gamma.svg" alt="Gamma" className="h-8" />
            </div>
            <p className="text-sm text-slate-500">Trusted by startups and growth-stage teams</p>
          </div>
        </div>

        <div className="order-first lg:order-last">
          <div className="card shadow-lg bg-gradient-to-br from-white to-slate-50 border border-slate-100">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center text-white text-xl font-bold">AI</div>
              <div>
                <h3 className="text-lg font-semibold">Prototype in days, ship in weeks</h3>
                <p className="text-sm text-slate-600 mt-1">We prototype quickly using AI-assisted scaffolding and validated sprints to minimize time-to-market without sacrificing quality.</p>
                <ul className="mt-3 text-sm text-slate-600 space-y-1">
                  <li>Scoped roadmap in 48 hours</li>
                  <li>Clear milestones & budget estimates</li>
                  <li>Flexible engagement models</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-lg border border-slate-100">
                <div className="text-sm text-slate-500">Avg delivery</div>
                <div className="mt-1 text-lg font-semibold">3–6 weeks</div>
              </div>
              <div className="p-4 bg-white rounded-lg border border-slate-100">
                <div className="text-sm text-slate-500">Avg cost savings</div>
                <div className="mt-1 text-lg font-semibold">~30%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}