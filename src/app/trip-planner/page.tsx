'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Calendar, MapPin, Users, Clock, DollarSign, Plus, Trash2, Edit, Save } from 'lucide-react'

interface TripDay {
  id: string
  day: number
  title: string
  activities: Activity[]
}

interface Activity {
  id: string
  time: string
  title: string
  description: string
  location: string
  cost: string
}

export default function TripPlannerPage() {
  const [tripDetails, setTripDetails] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    travelers: '1',
    budget: '',
    description: ''
  })

  const [tripDays, setTripDays] = useState<TripDay[]>([
    {
      id: '1',
      day: 1,
      title: 'Day 1 - Arrival',
      activities: []
    }
  ])

  const [newActivity, setNewActivity] = useState<Activity>({
    id: '',
    time: '',
    title: '',
    description: '',
    location: '',
    cost: ''
  })

  const [editingDay, setEditingDay] = useState<string | null>(null)

  const handleTripDetailChange = (field: string, value: string) => {
    setTripDetails(prev => ({ ...prev, [field]: value }))
  }

  const addTripDay = () => {
    const newDay: TripDay = {
      id: Date.now().toString(),
      day: tripDays.length + 1,
      title: `Day ${tripDays.length + 1}`,
      activities: []
    }
    setTripDays([...tripDays, newDay])
  }

  const removeTripDay = (dayId: string) => {
    setTripDays(tripDays.filter(day => day.id !== dayId))
  }

  const updateDayTitle = (dayId: string, title: string) => {
    setTripDays(tripDays.map(day => 
      day.id === dayId ? { ...day, title } : day
    ))
  }

  const addActivity = (dayId: string) => {
    if (!newActivity.title || !newActivity.time) return

    const activity: Activity = {
      ...newActivity,
      id: Date.now().toString()
    }

    setTripDays(tripDays.map(day => 
      day.id === dayId 
        ? { ...day, activities: [...day.activities, activity] }
        : day
    ))

    setNewActivity({
      id: '',
      time: '',
      title: '',
      description: '',
      location: '',
      cost: ''
    })
  }

  const removeActivity = (dayId: string, activityId: string) => {
    setTripDays(tripDays.map(day => 
      day.id === dayId 
        ? { ...day, activities: day.activities.filter(act => act.id !== activityId) }
        : day
    ))
  }

  const calculateTotalCost = () => {
    return tripDays.flatMap(day => day.activities)
      .reduce((total, activity) => {
        const cost = parseFloat(activity.cost) || 0
        return total + cost
      }, 0)
  }

  const saveTrip = () => {
    // Save trip logic here
    console.log('Saving trip:', { tripDetails, tripDays })
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Trip Planner</h1>
            <p className="text-gray-600">Create your perfect travel itinerary</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Trip Details */}
            <div className="lg:col-span-1">
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <span>Trip Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="destination">Destination</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="destination"
                        placeholder="Where are you going?"
                        className="pl-10"
                        value={tripDetails.destination}
                        onChange={(e) => handleTripDetailChange('destination', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="start-date">Start Date</Label>
                      <Input
                        id="start-date"
                        type="date"
                        value={tripDetails.startDate}
                        onChange={(e) => handleTripDetailChange('startDate', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="end-date">End Date</Label>
                      <Input
                        id="end-date"
                        type="date"
                        value={tripDetails.endDate}
                        onChange={(e) => handleTripDetailChange('endDate', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="travelers">Number of Travelers</Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Select value={tripDetails.travelers} onValueChange={(value) => handleTripDetailChange('travelers', value)}>
                        <SelectTrigger className="pl-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Person</SelectItem>
                          <SelectItem value="2">2 People</SelectItem>
                          <SelectItem value="3">3 People</SelectItem>
                          <SelectItem value="4">4 People</SelectItem>
                          <SelectItem value="5+">5+ People</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="budget">Budget</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="budget"
                        placeholder="Your budget"
                        className="pl-10"
                        value={tripDetails.budget}
                        onChange={(e) => handleTripDetailChange('budget', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Trip Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your trip..."
                      value={tripDetails.description}
                      onChange={(e) => handleTripDetailChange('description', e.target.value)}
                    />
                  </div>

                  <Button onClick={saveTrip} className="w-full bg-blue-600 hover:bg-blue-700">
                    Save Trip
                  </Button>
                </CardContent>
              </Card>

              {/* Trip Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Trip Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Days:</span>
                      <span className="font-semibold">{tripDays.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Activities:</span>
                      <span className="font-semibold">
                        {tripDays.reduce((total, day) => total + day.activities.length, 0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estimated Cost:</span>
                      <span className="font-semibold">${calculateTotalCost().toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Itinerary */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-blue-900">Itinerary</h2>
                <Button onClick={addTripDay} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Day
                </Button>
              </div>

              <div className="space-y-6">
                {tripDays.map((day) => (
                  <Card key={day.id} className="border-blue-100">
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        {editingDay === day.id ? (
                          <div className="flex items-center space-x-2 flex-1">
                            <Input
                              value={day.title}
                              onChange={(e) => updateDayTitle(day.id, e.target.value)}
                              className="text-lg font-semibold"
                            />
                            <Button
                              size="sm"
                              onClick={() => setEditingDay(null)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Save className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <CardTitle className="text-blue-900">{day.title}</CardTitle>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingDay(day.id)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                        {tripDays.length > 1 && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => removeTripDay(day.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {day.activities.map((activity) => (
                          <div key={activity.id} className="border-l-4 border-blue-400 pl-4 py-2">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <Clock className="h-4 w-4 text-blue-600" />
                                  <span className="font-medium text-blue-900">{activity.time}</span>
                                  <span className="text-gray-600">-</span>
                                  <span className="font-semibold">{activity.title}</span>
                                </div>
                                {activity.description && (
                                  <p className="text-gray-600 text-sm mb-1">{activity.description}</p>
                                )}
                                {activity.location && (
                                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                                    <MapPin className="h-3 w-3" />
                                    <span>{activity.location}</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center space-x-2">
                                {activity.cost && (
                                  <span className="text-sm font-medium text-green-600">
                                    ${activity.cost}
                                  </span>
                                )}
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => removeActivity(day.id, activity.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* Add Activity Form */}
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                          <h4 className="font-medium text-gray-700 mb-3">Add Activity</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <Input
                              placeholder="Time (e.g., 9:00 AM)"
                              value={newActivity.time}
                              onChange={(e) => setNewActivity({...newActivity, time: e.target.value})}
                            />
                            <Input
                              placeholder="Activity title"
                              value={newActivity.title}
                              onChange={(e) => setNewActivity({...newActivity, title: e.target.value})}
                            />
                            <Input
                              placeholder="Location"
                              value={newActivity.location}
                              onChange={(e) => setNewActivity({...newActivity, location: e.target.value})}
                            />
                            <Input
                              placeholder="Cost (optional)"
                              value={newActivity.cost}
                              onChange={(e) => setNewActivity({...newActivity, cost: e.target.value})}
                            />
                          </div>
                          <Textarea
                            placeholder="Description (optional)"
                            value={newActivity.description}
                            onChange={(e) => setNewActivity({...newActivity, description: e.target.value})}
                            className="mt-3"
                          />
                          <Button
                            onClick={() => addActivity(day.id)}
                            className="mt-3 bg-blue-600 hover:bg-blue-700"
                            disabled={!newActivity.title || !newActivity.time}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Activity
                          </Button>
                        </div>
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