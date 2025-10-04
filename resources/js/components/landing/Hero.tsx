import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'

export default function Hero() {
  return (
    <section className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-24 text-center">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/10 via-background/50 to-background" />
      
      {/* Hero content */}
      <div className="space-y-6">
        <div className="flex items-center justify-center">
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-foreground/10 shadow-xl">
            <img
              src="/images/profile.jpg"
              alt="Profile"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://avatars.githubusercontent.com/u/124599?v=4'
              }}
            />
          </div>
        </div>
        <h1 className="max-w-4xl bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-5xl font-bold leading-tight text-transparent sm:text-6xl">
          Hi, I'm Rasya
        </h1>
        <p className="max-w-2xl text-xl text-muted-foreground">
          Full Stack Developer specializing in modern web technologies.
          Passionate about creating beautiful and functional applications.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a href="#contact" className="inline-block">
            <Button size="lg" className="w-full sm:w-auto">
              Contact Me
            </Button>
          </a>
          <a href="#projects" className="inline-block">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              View Projects
            </Button>
          </a>
        </div>
      </div>

      {/* Skills cards */}
      <div className="mt-16 grid w-full max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
          <CardHeader>
            <CardTitle>Frontend Development</CardTitle>
            <CardDescription>Modern UI/UX Development</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              React.js, TypeScript, Tailwind CSS, Next.js, and modern frontend tools
            </p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
          <CardHeader>
            <CardTitle>Backend Development</CardTitle>
            <CardDescription>Robust Server Solutions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Laravel, Node.js, RESTful APIs, Database Design, and System Architecture
            </p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
          <CardHeader>
            <CardTitle>DevOps & Tools</CardTitle>
            <CardDescription>Development & Deployment</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Git, Docker, CI/CD, AWS, and modern development workflows
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
