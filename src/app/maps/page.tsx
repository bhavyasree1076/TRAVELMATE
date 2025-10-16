'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { InteractiveMap } from '@/components/maps/interactive-map'
import { 
  MapPin, 
  Search, 
  Navigation, 
  Star, 
  Clock, 
  DollarSign,
  Camera,
  Hotel,
  Utensils,
  Plane,
  Train,
  Car,
  Ticket,
  Heart,
  Share2,
  Filter,
  Layers,
  Maximize2,
  Download
} from 'lucide-react'

interface Location {
  id: string
  name: string
  type: 'hotel' | 'restaurant' | 'attraction' | 'transport' | 'shopping'
  lat: number
  lng: number
  rating: number
  price: string
  description: string
  image: string
  distance?: string
  openHours?: string
  address: string
  saved: boolean
}

const mockLocations: Location[] = [
  {
    id: '1',
    name: 'Eiffel Tower',
    type: 'attraction',
    lat: 48.8584,
    lng: 2.2945,
    rating: 4.6,
    price: '$$',
    description: 'Iconic iron lattice tower and symbol of Paris',
    image: '/eiffel-tower.jpg',
    distance: '2.3 km',
    openHours: '9:30 AM - 11:45 PM',
    address: 'Champ de Mars, 5 Avenue Anatole France, 75007 Paris',
    saved: true
  },
  {
    id: '2',
    name: 'Le Jules Verne',
    type: 'restaurant',
    lat: 48.8584,
    lng: 2.2945,
    rating: 4.8,
    price: '$$$$',
    description: 'Fine dining restaurant on the Eiffel Tower',
    image: '/restaurant.jpg',
    distance: '2.3 km',
    openHours: '12:00 PM - 2:00 PM, 7:00 PM - 9:30 PM',
    address: 'Eiffel Tower, 2nd floor, 75007 Paris',
    saved: false
  },
  {
    id: '3',
    name: 'Hotel Plaza Athénée',
    type: 'hotel',
    lat: 48.8658,
    lng: 2.3121,
    rating: 4.9,
    price: '$$$$',
    description: 'Luxury hotel on Avenue Montaigne',
    image: '/hotel.jpg',
    distance: '1.8 km',
    openHours: '24/7',
    address: '25 Avenue Montaigne, 75008 Paris',
    saved: true
  },
  {
    id: '4',
    name: 'Louvre Museum',
    type: 'attraction',
    lat: 48.8606,
    lng: 2.3376,
    rating: 4.7,
    price: '$$',
    description: 'World\'s largest art museum and historic monument',
    image: '/louvre.jpg',
    distance: '3.1 km',
    openHours: '9:00 AM - 6:00 PM',
    address: 'Rue de Rivoli, 75001 Paris',
    saved: false
  },
  {
    id: '5',
    name: 'Gare du Nord',
    type: 'transport',
    lat: 48.8809,
    lng: 2.3553,
    rating: 4.2,
    price: '$',
    description: 'Major railway station in northern Paris',
    image: '/station.jpg',
    distance: '4.5 km',
    openHours: '5:00 AM - 1:00 AM',
    address: '18 Rue de Dunkerque, 75010 Paris',
    saved: false
  }
]

export default function MapsPage() {
  const [locations, setLocations] = useState<Location[]>(mockLocations)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [mapView, setMapView] = useState<'standard' | 'satellite' | 'terrain'>('standard')
  const [mapCenter, setMapCenter] = useState<[number, number]>([48.8566, 2.3522]) // Paris coordinates
  const [mapZoom, setMapZoom] = useState(13)

  const getLocationIcon = (type: string) => {
    switch (type) {
      case 'hotel':
        return <Hotel className="h-5 w-5" />
      case 'restaurant':
        return <Utensils className="h-5 w-5" />
      case 'attraction':
        return <Camera className="h-5 w-5" />
      case 'transport':
        return <Train className="h-5 w-5" />
      case 'shopping':
        return <Car className="h-5 w-5" />
      default:
        return <MapPin className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hotel':
        return 'bg-blue-100 text-blue-800'
      case 'restaurant':
        return 'bg-orange-100 text-orange-800'
      case 'attraction':
        return 'bg-purple-100 text-purple-800'
      case 'transport':
        return 'bg-green-100 text-green-800'
      case 'shopping':
        return 'bg-pink-100 text-pink-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const toggleSaveLocation = (locationId: string) => {
    setLocations(locations.map(location => 
      location.id === locationId 
        ? { ...location, saved: !location.saved }
        : location
    ))
  }

  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.address.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = filterType === 'all' || location.type === filterType
    
    return matchesSearch && matchesType
  })

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location)
    setMapCenter([location.lat, location.lng])
    setMapZoom(16)
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Interactive Maps</h1>
            <p className="text-gray-600">Explore destinations and find nearby attractions</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map Section */}
            <div className="lg:col-span-2">
              <Card className="h-[600px]">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      <span>Paris, France</span>
                    </CardTitle>
                    <div className="flex space-x-2">
                      <Select value={mapView} onValueChange={(value: any) => setMapView(value)}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard</SelectItem>
                          <SelectItem value="satellite">Satellite</SelectItem>
                          <SelectItem value="terrain">Terrain</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button size="sm" variant="outline">
                        <Layers className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Maximize2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0 h-[520px]">
                  <InteractiveMap
                    locations={filteredLocations}
                    selectedLocation={selectedLocation}
                    onLocationClick={handleLocationClick}
                    center={mapCenter}
                    zoom={mapZoom}
                    onZoomChange={setMapZoom}
                    viewMode={mapView}
                  />
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Navigation className="h-4 w-4 mr-2" />
                  Get Directions
                </Button>
                <Button variant="outline">
                  <Search className="h-4 w-4 mr-2" />
                  Near Me
                </Button>
                <Button variant="outline">
                  <Heart className="h-4 w-4 mr-2" />
                  Saved Places
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Map
                </Button>
              </div>
            </div>

            {/* Locations List */}
            <div className="lg:col-span-1">
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Search className="h-5 w-5 text-blue-600" />
                    <span>Search Locations</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search places..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="hotel">Hotels</SelectItem>
                      <SelectItem value="restaurant">Restaurants</SelectItem>
                      <SelectItem value="attraction">Attractions</SelectItem>
                      <SelectItem value="transport">Transport</SelectItem>
                      <SelectItem value="shopping">Shopping</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Selected Location Details */}
              {selectedLocation && (
                <Card className="mb-6 border-blue-200">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{selectedLocation.name}</CardTitle>
                        <p className="text-sm text-gray-600">{selectedLocation.address}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleSaveLocation(selectedLocation.id)}
                        className={selectedLocation.saved ? 'text-red-600' : ''}
                      >
                        <Heart className={`h-4 w-4 ${selectedLocation.saved ? 'fill-current' : ''}`} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{selectedLocation.rating}</span>
                        </div>
                        <Badge className={getTypeColor(selectedLocation.type)}>
                          {selectedLocation.type.charAt(0).toUpperCase() + selectedLocation.type.slice(1)}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-gray-600">{selectedLocation.description}</p>
                      
                      <div className="space-y-2">
                        {selectedLocation.distance && (
                          <div className="flex items-center space-x-2 text-sm">
                            <Navigation className="h-4 w-4 text-gray-400" />
                            <span>{selectedLocation.distance} away</span>
                          </div>
                        )}
                        {selectedLocation.openHours && (
                          <div className="flex items-center space-x-2 text-sm">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span>{selectedLocation.openHours}</span>
                          </div>
                        )}
                        <div className="flex items-center space-x-2 text-sm">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span>{selectedLocation.price}</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 pt-2">
                        <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                          <Navigation className="h-4 w-4 mr-1" />
                          Directions
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Locations List */}
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredLocations.map((location) => (
                  <Card 
                    key={location.id} 
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedLocation?.id === location.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => handleLocationClick(location)}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="p-1 bg-blue-100 rounded text-blue-600">
                            {getLocationIcon(location.type)}
                          </div>
                          <h4 className="font-medium text-blue-900">{location.name}</h4>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleSaveLocation(location.id)
                          }}
                          className={location.saved ? 'text-red-600' : ''}
                        >
                          <Heart className={`h-4 w-4 ${location.saved ? 'fill-current' : ''}`} />
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span>{location.rating}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-600">{location.price}</span>
                        </div>
                        {location.distance && (
                          <span className="text-gray-500">{location.distance}</span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}