// Simple authentication utilities for demo purposes
// In production, this would integrate with a proper auth service

export interface User {
  id: string
  email: string
  name: string
}

const ADMIN_CREDENTIALS = {
  email: "admin@usmanjaved.com",
  password: "admin123",
}

export function login(email: string, password: string): Promise<User | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        const user: User = {
          id: "1",
          email: ADMIN_CREDENTIALS.email,
          name: "Usman Javed",
        }
        localStorage.setItem("auth_user", JSON.stringify(user))
        resolve(user)
      } else {
        resolve(null)
      }
    }, 1000) // Simulate API delay
  })
}

export function logout(): void {
  localStorage.removeItem("auth_user")
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null

  const userStr = localStorage.getItem("auth_user")
  if (!userStr) return null

  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null
}
