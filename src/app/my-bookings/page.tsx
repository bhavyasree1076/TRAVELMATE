'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign, 
  Plane, 
  Hotel, 
  Car, 
  Ticket,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'

interface Booking {
  id: string
  type: 'flight' | 'hotel' | 'car' | 'activity'
  title: string
  destination: string
  startDate: string
  endDate: string
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed'
  price: number
  travelers: number
  bookingReference: string
  description?: string
}

const mockBookings: Booking[] = [
  {
    id: '1',
    type: 'flight',
    title: 'New York to Paris',
    destination: 'Paris, France',
    startDate: '2024-03-15',
    endDate: '2024-03-22',
    status: 'confirmed',
    price: 850,
    travelers: 2,
    bookingReference: 'FLT-2024-001',
    description: 'Round trip economy class'
  },
  {
    id: '2',
    type: 'hotel',
    title: 'Hotel Le Marais',
    destination: 'Paris, France',
    startDate: '2024-03-15',
    endDate: '2024-03-22',
    status: 'confirmed',
    price: 1200,
    travelers: 2,
    bookingReference: 'HTL-2024-002',
    description: 'Deluxe room with city view'
  },
  {
    id: '3',
    type: 'activity',
    title: 'Eiffel Tower Tour',
    destination: 'Paris, France',
    startDate: '2024-03-16',
    endDate: '2024-03-16',
    status: 'pending',
    price: 75,
    travelers: 2,
    bookingReference: 'ACT-2024-003',
    description: 'Skip-the-line tickets with guide'
  },
  {
    id: '4',
    type: 'car',
    title: 'Rental Car - Paris',
    destination: 'Paris, France',
    startDate: '2024-03-18',
    endDate: '2024-03-20',
    status: 'confirmed',
    price: 180,
    travelers: 2,
    bookingReference: 'CAR-2024-004',
    description: 'Compact automatic transmission'
  },
  {
    id: '5',
    type: 'flight',
    title: 'London to Tokyo',
    destination: 'Tokyo, Japan',
    startDate: '2024-05-10',
    endDate: '2024-05-25',
    status: 'confirmed',
    price: 1200,
    travelers: 1,
    bookingReference: 'FLT-2024-005',
    description: 'Business class round trip'
  }
]

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const getBookingIcon = (type: string) => {
    switch (type) {
      case 'flight':
        return <Plane className="h-5 w-5" />
      case 'hotel':
        return <Hotel className="h-5 w-5" />
      case 'car':
        return <Car className="h-5 w-5" />
      case 'activity':
        return <Ticket className="h-5 w-5" />
      default:
        return <Calendar className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4" />
      case 'pending':
        return <Clock className="h-4 w-4" />
      case 'cancelled':
        return <XCircle className="h-4 w-4" />
      case 'completed':
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.bookingReference.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = filterType === 'all' || booking.type === filterType
    const matchesStatus = filterStatus === 'all' || booking.status === filterStatus
    
    return matchesSearch && matchesType && matchesStatus
  })

  const cancelBooking = (bookingId: string) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, status: 'cancelled' as const }
        : booking
    ))
  }

  const deleteBooking = (bookingId: string) => {
    setBookings(bookings.filter(booking => booking.id !== bookingId))
  }

  const downloadBooking = (booking: Booking) => {
    // Simulate download
    console.log('Downloading booking:', booking)
  }

  const totalSpent = bookings
    .filter(b => b.status !== 'cancelled')
    .reduce((total, booking) => total + booking.price, 0)

  const upcomingBookings = bookings.filter(b => 
    b.status === 'confirmed' && new Date(b.startDate) > new Date()
  ).length

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">My Bookings</h1>
            <p className="text-gray-600">Manage all your travel bookings in one place</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Total Bookings</p>
                    <p className="text-2xl font-bold text-blue-900">{bookings.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Clock className="h-8 w-8 text-yellow-600" />
                  <div>
                    <p className="text-sm text-gray-600">Upcoming</p>
                    <p className="text-2xl font-bold text-yellow-900">{upcomingBookings}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Confirmed</p>
                    <p className="text-2xl font-bold text-green-900">
                      {bookings.filter(b => b.status === 'confirmed').length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Total Spent</p>
                    <p className="text-2xl font-bold text-purple-900">${totalSpent}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search bookings..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="flight">Flights</SelectItem>
                    <SelectItem value="hotel">Hotels</SelectItem>
                    <SelectItem value="car">Car Rentals</SelectItem>
                    <SelectItem value="activity">Activities</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Bookings List */}
          <div className="space-y-4">
            {filteredBookings.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters</p>
                </CardContent>
              </Card>
            ) : (
              filteredBookings.map((booking) => (
                <Card key={booking.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                            {getBookingIcon(booking.type)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-blue-900">{booking.title}</h3>
                            <p className="text-sm text-gray-600">{booking.bookingReference}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{booking.destination}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">
                              {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{booking.travelers} Travelers</span>
                          </div>
                        </div>

                        {booking.description && (
                          <p className="text-sm text-gray-600 mt-2">{booking.description}</p>
                        )}
                      </div>

                      <div className="flex flex-col items-end space-y-2 mt-4 md:mt-0">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-900">${booking.price}</p>
                          <Badge className={getStatusColor(booking.status)}>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(booking.status)}
                              <span>{booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                            </div>
                          </Badge>
                        </div>

                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => downloadBooking(booking)}>
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                          {booking.status === 'confirmed' && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => cancelBooking(booking.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              Cancel
                            </Button>
                          )}
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => deleteBooking(booking.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}