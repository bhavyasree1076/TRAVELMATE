interface User {
  id: string
  email: string
  name?: string
  phone?: string
  memberSince: string
  loyaltyPoints: number
  membershipLevel: string
}

interface LoginResponse {
  message: string
  user: User
}

interface RegisterResponse {
  message: string
  user: User
}

class AuthService {
  private baseUrl = '/api/auth'

  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await fetch(`${this.baseUrl}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Login failed')
    }

    return response.json()
  }

  async register(email: string, password: string, name?: string, phone?: string): Promise<RegisterResponse> {
    const response = await fetch(`${this.baseUrl}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password, name, phone }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Registration failed')
    }

    return response.json()
  }

  async logout(): Promise<void> {
    // In a real app, you might want to call a logout endpoint
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user')
    }
    // Also clear the cookie
    document.cookie = 'user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
  }

  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null
    
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  }

  setCurrentUser(user: User): void {
    if (typeof window === 'undefined') return
    
    localStorage.setItem('user', JSON.stringify(user))
    // Also set a cookie for middleware
    const expires = new Date()
    expires.setDate(expires.getDate() + 7) // 7 days
    document.cookie = `user=${JSON.stringify(user)}; expires=${expires.toUTCString()}; path=/;`
  }

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  }
}

export const authService = new AuthService()
export type { User, LoginResponse, RegisterResponse }