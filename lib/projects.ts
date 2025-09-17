// Mock project management utilities
// In production, this would integrate with a database

export interface Project {
  id: number
  title: string
  description: string
  image: string
  technologies: string[]
  liveUrl: string
  githubUrl: string
  featured: boolean
  createdAt: string
}

const STORAGE_KEY = "portfolio_projects"

// Initialize with default projects if none exist
const defaultProjects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack MERN application with payment integration, user authentication, and admin dashboard.",
    image: "/modern-ecommerce-interface.png",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/usmanjaved/ecommerce",
    featured: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates and team collaboration features.",
    image: "/task-management-dashboard.png",
    technologies: ["React", "Socket.io", "Node.js", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/usmanjaved/taskmanager",
    featured: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Social Media Dashboard",
    description: "Analytics dashboard for social media management with data visualization and reporting.",
    image: "/social-media-analytics-dashboard.png",
    technologies: ["React", "Chart.js", "Express", "MongoDB"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/usmanjaved/social-dashboard",
    featured: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    title: "Weather App",
    description: "Real-time weather application with location-based forecasts and interactive maps.",
    image: "/weather-app-interface-with-maps.jpg",
    technologies: ["React", "OpenWeather API", "Mapbox", "CSS3"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/usmanjaved/weather-app",
    featured: false,
    createdAt: new Date().toISOString(),
  },
]

export function getProjects(): Project[] {
  if (typeof window === "undefined") return defaultProjects

  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProjects))
    return defaultProjects
  }

  try {
    return JSON.parse(stored)
  } catch {
    return defaultProjects
  }
}

export function saveProjects(projects: Project[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

export function addProject(project: Omit<Project, "id" | "createdAt">): Project {
  const projects = getProjects()
  const newProject: Project = {
    ...project,
    id: Math.max(...projects.map((p) => p.id), 0) + 1,
    createdAt: new Date().toISOString(),
  }

  const updatedProjects = [...projects, newProject]
  saveProjects(updatedProjects)
  return newProject
}

export function updateProject(id: number, updates: Partial<Project>): Project | null {
  const projects = getProjects()
  const index = projects.findIndex((p) => p.id === id)

  if (index === -1) return null

  const updatedProject = { ...projects[index], ...updates }
  projects[index] = updatedProject
  saveProjects(projects)
  return updatedProject
}

export function deleteProject(id: number): boolean {
  const projects = getProjects()
  const filteredProjects = projects.filter((p) => p.id !== id)

  if (filteredProjects.length === projects.length) return false

  saveProjects(filteredProjects)
  return true
}
