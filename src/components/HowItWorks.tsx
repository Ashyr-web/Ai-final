import React from 'react'
import SectionHeading from './shared/SectionHeading'

const steps = [
  { title: 'Submit request', desc: 'Share your goals and files using our consultation form.' },
  { title: 'Get solution & estimate', desc: 'We propose a scoped solution, timeline, and transparent estimate.' },
  { title: 'Development & delivery', desc: 'We deliver in sprints with demos, testing, and continuous feedback.' }
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-12">
      <SectionHeading eyebrow="How It Works" title="A simple, transparent process" />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <div key={s.title} className="card text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-sky-400 text-white flex items-center justify-center font-semibold">{i + 1}</div>
            <h4 className="mt-4 font-semibold">{s.title}</h4>
            <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}