import React from 'react'
import SectionHeading from './shared/SectionHeading'

const services = [
  {
    title: 'Web Development',
    desc: 'Modern, scalable web apps using React, Node, and cloud-native architectures for reliable growth.'
  },
  {
    title: 'AI & Automation',
    desc: 'Automate workflows and add AI features—recommendations, intelligent routing, and data-driven decisions.'
  },
  {
    title: 'Mobile Apps',
    desc: 'Cross-platform mobile apps built with React Native and native tooling for polished user experiences.'
  },
  {
    title: 'Dedicated Teams',
    desc: 'Extend your team with vetted engineers, project managers, and designers aligned to your roadmap.'
  }
]

export default function WhatWeDo() {
  return (
    <section id="services" className="py-12">
      <SectionHeading eyebrow="What We Do" title="End-to-end engineering services for startups" />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div key={s.title} className="card">
            <h4 className="text-lg font-semibold">{s.title}</h4>
            <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            <div className="mt-4">
              <a href="#contact" className="text-sm font-medium text-indigo-600 hover:underline">Start a project →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}