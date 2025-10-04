import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { 
  Code2, 
  Database, 
  Layout, 
  Server, 
  Smartphone, 
  GitBranch,
  Cloud,
  Wrench
} from 'lucide-react'

const skillCategories = [
  {
    id: 1,
    category: 'Frontend Development',
    icon: Layout,
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Next.js', level: 80 },
      { name: 'TailwindCSS', level: 95 },
      { name: 'Vue.js', level: 75 },
      { name: 'HTML/CSS', level: 95 },
    ],
    color: 'text-blue-500',
  },
  {
    id: 2,
    category: 'Backend Development',
    icon: Server,
    skills: [
      { name: 'Laravel', level: 90 },
      { name: 'Node.js', level: 85 },
      { name: 'PHP', level: 88 },
      { name: 'Express.js', level: 80 },
      { name: 'RESTful API', level: 92 },
      { name: 'GraphQL', level: 70 },
    ],
    color: 'text-green-500',
  },
  {
    id: 3,
    category: 'Database',
    icon: Database,
    skills: [
      { name: 'MySQL', level: 90 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'Redis', level: 75 },
      { name: 'Firebase', level: 70 },
    ],
    color: 'text-orange-500',
  },
  {
    id: 4,
    category: 'Mobile Development',
    icon: Smartphone,
    skills: [
      { name: 'React Native', level: 80 },
      { name: 'Flutter', level: 75 },
      { name: 'Expo', level: 78 },
    ],
    color: 'text-purple-500',
  },
  {
    id: 5,
    category: 'DevOps & Tools',
    icon: Cloud,
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 80 },
      { name: 'AWS', level: 75 },
      { name: 'CI/CD', level: 70 },
      { name: 'Linux', level: 85 },
    ],
    color: 'text-cyan-500',
  },
  {
    id: 6,
    category: 'Programming Languages',
    icon: Code2,
    skills: [
      { name: 'JavaScript', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'PHP', level: 90 },
      { name: 'Python', level: 75 },
      { name: 'Dart', level: 70 },
    ],
    color: 'text-red-500',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="w-full bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
            Skills & Technologies
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            My technical expertise and proficiency across various technologies and frameworks.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const IconComponent = category.icon
            return (
              <Card 
                key={category.id} 
                className="group overflow-hidden transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`rounded-lg bg-muted p-2 ${category.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{category.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.skills.map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Tools Section */}
        <div className="mt-12">
          <Card className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-muted p-2 text-yellow-500">
                  <Wrench className="h-6 w-6" />
                </div>
                <CardTitle>Tools & Workflows</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-1">
                  <h4 className="font-medium">Version Control</h4>
                  <p className="text-sm text-muted-foreground">Git, GitHub, GitLab</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-medium">Design Tools</h4>
                  <p className="text-sm text-muted-foreground">Figma, Adobe XD</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-medium">Testing</h4>
                  <p className="text-sm text-muted-foreground">Jest, PHPUnit, Cypress</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-medium">Project Management</h4>
                  <p className="text-sm text-muted-foreground">Jira, Trello, Notion</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
