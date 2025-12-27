import React, { useState } from 'react'
import SectionHeading from './shared/SectionHeading'

type FormState = {
  name: string
  email: string
  message: string
}

export default function CTAForm() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState<{ [K in keyof FormState]?: boolean }>({})
  const [submitted, setSubmitted] = useState(false)

  const emailIsValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const messageValid = (m: string) => m.trim().length >= 20
  const nameValid = (n: string) => n.trim().length >= 2

  const valid = nameValid(form.name) && emailIsValid(form.email) && messageValid(form.message)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setTouched(prev => ({ ...prev, [e.target.name]: true }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (!valid) return
    // Simulate submission success
    setSubmitted(true)
    setTimeout(() => {
      setForm({ name: '', email: '', message: '' })
      setSubmitted(false)
      alert('Thank you! We will reach out within 24 hours.')
    }, 600)
  }

  return (
    <section id="contact" className="py-12">
      <SectionHeading eyebrow="Call To Action" title="Start your project with a free consultation" />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="card">
          <h3 className="text-lg font-semibold">What we need</h3>
          <ul className="mt-3 text-sm text-slate-600 space-y-2">
            <li>Brief description of your product</li>
            <li>Key features & timeline</li>
            <li>Preferred budget range (if available)</li>
          </ul>
          <p className="mt-4 text-sm text-slate-500">We’ll review and respond with a scoped plan and estimate within 48 hours.</p>
        </div>

        <form onSubmit={handleSubmit} className="card" noValidate>
          <div>
            <label className="block text-sm font-medium text-slate-700">Your Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className="mt-2 block w-full rounded-md border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-indigo-200"
              placeholder="Alex Johnson"
            />
            {touched.name && !nameValid(form.name) && <p className="text-rose-600 text-sm mt-1">Please enter your full name.</p>}
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className="mt-2 block w-full rounded-md border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-indigo-200"
              placeholder="hello@company.com"
            />
            {touched.email && !emailIsValid(form.email) && <p className="text-rose-600 text-sm mt-1">Enter a valid email address.</p>}
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-slate-700">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
              rows={5}
              className="mt-2 block w-full rounded-md border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-indigo-200"
              placeholder="Briefly describe the project and goals (20+ characters)"
            />
            {touched.message && !messageValid(form.message) && <p className="text-rose-600 text-sm mt-1">Tell us a bit more so we can prepare a focused proposal.</p>}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button
              type="submit"
              disabled={!valid || submitted}
              className={`btn ${valid ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white' : 'bg-slate-100 text-slate-500 cursor-not-allowed'} rounded-md`}
              aria-disabled={!valid || submitted}
            >
              {submitted ? 'Sending…' : 'Get Free Consultation'}
            </button>
            <div className="text-sm text-slate-500">No commitments — we will propose a clear plan and estimate.</div>
          </div>
        </form>
      </div>
    </section>
  )
}