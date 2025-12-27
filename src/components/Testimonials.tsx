import React from 'react'
import SectionHeading from './shared/SectionHeading'

const testimonials = [
  {
    quote: 'NovaScale helped us move from idea to launch in six weeks. Their AI-driven prototyping saved us time and spared our small team from tedious work.',
    name: 'Jordan Miles',
    role: 'Founder, BrightCart'
  },
  {
    quote: 'The dedicated team model worked perfectly for us—clear milestones, proactive engineers, and transparent pricing.',
    name: 'Aisha Rahman',
    role: 'CTO, FinSeed'
  },
  {
    quote: 'They built a mobile app and automation that increased our activation rate by 24% within two months.',
    name: 'Carlos Mendoza',
    role: 'Product Lead, FlowPay'
  }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12">
      <SectionHeading eyebrow="Social Proof" title="Trusted by early-stage teams" />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <blockquote key={t.name} className="card">
            <p className="text-slate-700">“{t.quote}”</p>
            <footer className="mt-4 text-sm text-slate-500">
              <div className="font-semibold text-slate-900">{t.name}</div>
              <div>{t.role}</div>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}