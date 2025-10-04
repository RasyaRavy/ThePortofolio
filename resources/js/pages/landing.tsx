import React from 'react'
import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import Projects from '@/components/landing/Projects'
import Skills from '@/components/landing/Skills'
import Experience from '@/components/landing/Experience'
import Footer from '@/components/landing/Footer'
import { Head } from '@inertiajs/react'

export default function Landing() {
  return (
    <>
      <Head title="Rasya — Modern starter" />
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <Projects />
          <Skills />
          <Experience />
        </main>
        <Footer />
      </div>
    </>
  )
}
