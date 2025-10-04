import React from 'react'
import { Link } from '@inertiajs/react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-2xl font-bold text-transparent">
              Rasya
            </span>
          </Link>
        </div>
        
        <div className="hidden lg:flex lg:gap-x-8">
          <a href="#about" className="text-sm font-semibold leading-6 text-foreground hover:text-foreground/80">
            About
          </a>
          <a href="#projects" className="text-sm font-semibold leading-6 text-foreground hover:text-foreground/80">
            Projects
          </a>
          <a href="#skills" className="text-sm font-semibold leading-6 text-foreground hover:text-foreground/80">
            Skills
          </a>
          <a href="#experience" className="text-sm font-semibold leading-6 text-foreground hover:text-foreground/80">
            Experience
          </a>
        </div>

        <div className="flex flex-1 items-center justify-end gap-x-4">
          <a href="#contact">
            <Button size="sm" className="shadow-sm">
              Contact Me
              <span aria-hidden="true" className="ml-1.5 text-xs">→</span>
            </Button>
          </a>
        </div>
      </nav>
    </header>
  )
}
