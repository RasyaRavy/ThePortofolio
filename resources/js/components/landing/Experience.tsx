import React from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Briefcase, GraduationCap, Calendar } from 'lucide-react'

const experiences = [
  {
    id: 1,
    type: 'work',
    company: 'Tech Solutions Inc.',
    position: 'Senior Full Stack Developer',
    location: 'Jakarta, Indonesia',
    period: 'Jan 2022 - Present',
    description: 'Leading development of enterprise web applications using modern tech stack. Mentoring junior developers and implementing best practices.',
    achievements: [
      'Architected and deployed 5+ production applications',
      'Reduced application load time by 40% through optimization',
      'Led a team of 4 developers on major projects',
      'Implemented CI/CD pipelines reducing deployment time by 60%',
    ],
    technologies: ['React', 'Laravel', 'AWS', 'Docker', 'MySQL'],
  },
  {
    id: 2,
    type: 'work',
    company: 'Digital Agency Co.',
    position: 'Full Stack Developer',
    location: 'Bandung, Indonesia',
    period: 'Mar 2020 - Dec 2021',
    description: 'Developed and maintained client websites and web applications. Collaborated with designers and project managers to deliver high-quality solutions.',
    achievements: [
      'Delivered 15+ client projects on time and within budget',
      'Improved code quality with testing coverage of 80%+',
      'Integrated third-party APIs and payment gateways',
    ],
    technologies: ['Vue.js', 'Node.js', 'MongoDB', 'TailwindCSS'],
  },
  {
    id: 3,
    type: 'work',
    company: 'StartUp Hub',
    position: 'Junior Web Developer',
    location: 'Remote',
    period: 'Jun 2018 - Feb 2020',
    description: 'Started career building responsive websites and learning modern web development practices. Contributed to various startup projects.',
    achievements: [
      'Built 10+ responsive websites from scratch',
      'Learned and applied agile development methodologies',
      'Collaborated with cross-functional teams',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Bootstrap'],
  },
]

const education = [
  {
    id: 1,
    type: 'education',
    institution: 'University of Technology',
    degree: 'Bachelor of Computer Science',
    location: 'Jakarta, Indonesia',
    period: '2014 - 2018',
    description: 'Focused on software engineering, data structures, algorithms, and web development.',
    achievements: [
      'GPA: 3.8/4.0',
      'Dean\'s List for 6 semesters',
      'Final Project: E-Learning Platform (A+)',
      'Active member of Programming Club',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
            Experience & Education
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            My professional journey and educational background in software development.
          </p>
        </div>

        {/* Work Experience Section */}
        <div className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold">Work Experience</h3>
          </div>

          <div className="relative space-y-8">
            {/* Timeline line */}
            <div className="absolute left-0 top-0 hidden h-full w-0.5 bg-border md:block md:left-[2.5rem]" />

            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 hidden h-5 w-5 rounded-full border-4 border-background bg-primary md:block md:left-[2rem]" />

                <div className="md:ml-20">
                  <Card className="overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-xl">{exp.position}</CardTitle>
                          <CardDescription className="flex items-center gap-2 text-base">
                            <span className="font-semibold text-foreground">{exp.company}</span>
                            <span>•</span>
                            <span>{exp.location}</span>
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="flex w-fit items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">{exp.description}</p>
                      
                      {/* Achievements */}
                      <div>
                        <h4 className="mb-2 font-semibold">Key Achievements:</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold">Education</h3>
          </div>

          <div className="relative space-y-8">
            {/* Timeline line */}
            <div className="absolute left-0 top-0 hidden h-full w-0.5 bg-border md:block md:left-[2.5rem]" />

            {education.map((edu) => (
              <div key={edu.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 hidden h-5 w-5 rounded-full border-4 border-background bg-primary md:block md:left-[2rem]" />

                <div className="md:ml-20">
                  <Card className="overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-xl">{edu.degree}</CardTitle>
                          <CardDescription className="flex items-center gap-2 text-base">
                            <span className="font-semibold text-foreground">{edu.institution}</span>
                            <span>•</span>
                            <span>{edu.location}</span>
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="flex w-fit items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {edu.period}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">{edu.description}</p>
                      
                      {/* Highlights */}
                      <div>
                        <h4 className="mb-2 font-semibold">Highlights:</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {edu.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
