"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Server, Smartphone } from "lucide-react"
import Link from "next/link"
import { getProjects, type Project } from "@/lib/projects"

const skills = [
  { name: "Frontend", icon: Code2, items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { name: "Backend", icon: Server, items: ["Node.js", "Express", "REST APIs", "GraphQL"] },
  { name: "Database", icon: Database, items: ["MongoDB", "PostgreSQL", "Redis", "Prisma"] },
  { name: "Mobile", icon: Smartphone, items: ["React Native", "Expo", "Flutter", "PWA"] },
]

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    setProjects(getProjects())
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Usman Javed
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">
                About
              </Link>
              <Link href="#projects" className="text-gray-600 hover:text-blue-600 transition-colors">
                Projects
              </Link>
              <Link href="#skills" className="text-gray-600 hover:text-blue-600 transition-colors">
                Skills
              </Link>
              <Link href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">
                Contact
              </Link>
              <Link href="/admin" className="text-sm text-gray-500 hover:text-gray-700">
                Admin
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
              Available for Freelance
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent text-balance">
              MERN Stack Developer
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 text-pretty max-w-3xl mx-auto">
              Building modern, scalable web applications with React, Node.js, and cutting-edge technologies. Passionate
              about creating exceptional user experiences and robust backend systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#projects">View My Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">About Me</h2>
            <p className="text-lg text-gray-600 mb-8 text-pretty">
              I'm a passionate MERN Stack Developer with 3+ years of experience building full-stack web applications. I
              specialize in creating scalable, user-friendly solutions that solve real-world problems. My expertise
              spans from responsive frontend interfaces to robust backend architectures.
            </p>
            <div className="flex justify-center gap-6">
              <Link
                href="https://github.com/usmanjaved"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link
                href="https://linkedin.com/in/usmanjaved"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link href="mailto:usman@example.com" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Mail className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Skills & Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {skills.map((skill) => (
              <Card
                key={skill.name}
                className="text-center hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm"
              >
                <CardHeader>
                  <skill.icon className="h-12 w-12 mx-auto text-blue-600 mb-4" />
                  <CardTitle className="text-xl">{skill.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {skill.items.map((item) => (
                      <Badge key={item} variant="secondary" className="text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="overflow-hidden hover:shadow-xl transition-shadow bg-white/80 backdrop-blur-sm"
              >
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  {project.featured && (
                    <Badge className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-gray-600">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={project.liveUrl} target="_blank">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={project.githubUrl} target="_blank">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">Let's Work Together</h2>
            <p className="text-lg text-gray-600 mb-8 text-pretty">
              I'm always interested in new opportunities and exciting projects. Whether you need a full-stack
              application or want to discuss your next idea, let's connect!
            </p>
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <Mail className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-600">usman@example.com</p>
                  </div>
                  <div>
                    <Linkedin className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                    <p className="font-semibold">LinkedIn</p>
                    <p className="text-gray-600">linkedin.com/in/usmanjaved</p>
                  </div>
                  <div>
                    <Github className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                    <p className="font-semibold">GitHub</p>
                    <p className="text-gray-600">github.com/usmanjaved</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white">
        <div className="container mx-auto text-center">
          <p className="text-gray-400">© 2024 Usman Javed. Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  )
}
