import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plane, Map, Calendar, BookOpen, LayoutDashboard, Bot, Star, Users, Globe } from 'lucide-react'
import { authService } from '@/lib/auth'
import { useEffect, useState } from 'react'

export default function Home() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    setUser(currentUser)
  }, [])

  const features = [
    {
      icon: Calendar,
      title: 'Trip Planner',
      description: 'Plan your perfect itinerary with our intelligent trip planner',
      href: '/trip-planner'
    },
    {
      icon: BookOpen,
      title: 'My Bookings',
      description: 'Manage all your travel bookings in one place',
      href: '/my-bookings'
    },
    {
      icon: Map,
      title: 'Interactive Maps',
      description: 'Explore destinations with detailed interactive maps',
      href: '/maps'
    },
    {
      icon: LayoutDashboard,
      title: 'Dashboard',
      description: 'Track your travel statistics and preferences',
      href: '/dashboard'
    },
    {
      icon: Bot,
      title: 'TravelMate AI',
      description: 'Get personalized travel recommendations from AI',
      href: '/travelmate-ai'
    }
  ]

  const stats = [
    { icon: Users, label: 'Happy Travelers', value: '50K+' },
    { icon: Globe, label: 'Destinations', value: '100+' },
    { icon: Star, label: 'Average Rating', value: '4.8' },
    { icon: Plane, label: 'Trips Planned', value: '25K+' }
  ]

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Plane className="h-16 w-16 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">
              Welcome to <span className="text-blue-600">TRAVELMATE</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Your ultimate travel companion for planning, booking, and exploring the world. 
              Let AI-powered features make your journey unforgettable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-blue-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section - Only show when logged in */}
      {user && (
        <section className="py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                Everything You Need for Perfect Travel
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From planning your itinerary to managing bookings, we've got you covered every step of the way.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <Link key={index} href={feature.href}>
                    <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-blue-100">
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Icon className="h-6 w-6 text-blue-600" />
                          </div>
                          <CardTitle className="text-blue-900">{feature.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-gray-600">
                          {feature.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section - Only show when not logged in */}
      {!user && (
        <section className="py-20 bg-blue-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of travelers who trust TRAVELMATE for their journeys.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                  Sign In Now
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </MainLayout>
  )
}