import React from 'react'
import SectionHeading from './shared/SectionHeading'

const reasons = [
  {
    title: 'AI-optimized workflows',
    desc: 'Reduce manual overhead and accelerate delivery with automation in planning, testing, and deployment.'
  },
  {
    title: 'Cost efficiency',
    desc: 'Transparent pricing and predictable milestones so you can scale without surprises.'
  },
  {
    title: 'Experienced engineers',
    desc: 'Senior engineers with startup experience focused on pragmatic, maintainable systems.'
  },
  {
    title: 'Fast turnaround',
    desc: 'Rapid prototyping, focused sprints, and clear delivery timelines to keep momentum.'
  }
]

export default function WhyChooseUs() {
  return (
    <section className="py-12">
      <SectionHeading eyebrow="Why Choose Us" title="A partner built for fast-moving teams" />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {reasons.map(r => (
          <div key={r.title} className="card flex gap-4 items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">{r.title.split(' ')[0][0]}</div>
            <div>
              <h4 className="font-semibold">{r.title}</h4>
              <p className="mt-1 text-sm text-slate-600">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}