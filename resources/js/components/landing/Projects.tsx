import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with payment integration, inventory management, and admin dashboard.',
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&auto=format&fit=crop',
    technologies: ['React', 'Laravel', 'MySQL', 'Stripe'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: true,
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates and team collaboration features.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: true,
  },
  {
    id: 3,
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for social media management with data visualization and reporting tools.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop',
    technologies: ['Vue.js', 'Node.js', 'MongoDB', 'Chart.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: false,
  },
  {
    id: 4,
    title: 'Weather Forecast App',
    description: 'Real-time weather information with interactive maps and 7-day forecasts using external APIs.',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&auto=format&fit=crop',
    technologies: ['React Native', 'Redux', 'OpenWeather API'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: false,
  },
  {
    id: 5,
    title: 'Blog CMS',
    description: 'A modern content management system with Markdown support, SEO optimization, and multi-user capabilities.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop',
    technologies: ['Laravel', 'Inertia.js', 'React', 'TailwindCSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: false,
  },
  {
    id: 6,
    title: 'Fitness Tracker',
    description: 'Track your workouts, nutrition, and progress with personalized fitness plans and goal tracking.',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&auto=format&fit=crop',
    technologies: ['Flutter', 'Firebase', 'Chart.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: false,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A collection of my recent work showcasing modern web development and creative problem-solving.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card 
              key={project.id} 
              className="group relative flex flex-col overflow-hidden transition-all hover:shadow-xl"
            >
              {/* Project Image */}
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/800x450?text=Project+Image'
                  }}
                />
                {project.featured && (
                  <div className="absolute right-3 top-3">
                    <Badge className="bg-primary/90 text-primary-foreground">
                      Featured
                    </Badge>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              {/* Project Content */}
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-grow">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              {/* Project Links */}
              <CardFooter className="gap-2">
                <Button 
                  variant="default" 
                  size="sm" 
                  className="flex-1"
                  asChild
                >
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  asChild
                >
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
              View More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
