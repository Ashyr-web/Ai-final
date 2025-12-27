import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatWeDo from './components/WhatWeDo'
import WhyChooseUs from './components/WhyChooseUs'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import CTAForm from './components/CTAForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
          <WhatWeDo />
          <WhyChooseUs />
          <HowItWorks />
          <Testimonials />
          <CTAForm />
        </div>
      </main>
      <Footer />
    </div>
  )
}