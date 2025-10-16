'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Bot, 
  Send, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Users,
  Clock,
  Star,
  Lightbulb,
  Globe,
  Camera,
  Hotel,
  Utensils,
  Plane,
  Train,
  Car,
  Ticket,
  Heart,
  Share2,
  Download,
  RefreshCw,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Sparkles
} from 'lucide-react'

interface AIResponse {
  id: string
  type: 'recommendation' | 'itinerary' | 'advice' | 'translation'
  content: string
  timestamp: string
  helpful?: boolean
}

interface ChatMessage {
  id: string
  type: 'user' | 'ai'
  content: string
  timestamp: string
  recommendations?: AIResponse[]
}

const quickPrompts = [
  {
    icon: <MapPin className="h-4 w-4" />,
    text: "Best destinations for solo travel",
    category: "destinations"
  },
  {
    icon: <DollarSign className="h-4 w-4" />,
    text: "Budget-friendly travel tips",
    category: "budget"
  },
  {
    icon: <Camera className="h-4 w-4" />,
    text: "Hidden gems in Europe",
    category: "attractions"
  },
  {
    icon: <Hotel className="h-4 w-4" />,
    text: "Luxury hotel recommendations",
    category: "accommodation"
  },
  {
    icon: <Utensils className="h-4 w-4" />,
    text: "Local food experiences",
    category: "food"
  },
  {
    icon: <Plane className="h-4 w-4" />,
    text: "Flight booking strategies",
    category: "flights"
  }
]

const sampleResponses = {
  destinations: "Based on your preferences, I recommend: 1) Portugal - Affordable, safe, and rich in culture. 2) Japan - Excellent for solo travelers with amazing public transport. 3) New Zealand - Stunning nature and very welcoming to solo adventurers.",
  budget: "Here are my top budget travel tips: 1) Travel in the off-season for 30-50% savings. 2) Use local transport instead of taxis. 3) Eat at local street food stalls. 4) Stay in hostels or budget hotels. 5) Book flights 6-8 weeks in advance.",
  attractions: "Hidden gems in Europe: 1) Plitvice Lakes, Croatia - Stunning waterfalls. 2) Sintra, Portugal - Fairytale palaces. 3) Hallstatt, Austria - Picturesque lakeside village. 4) Faroe Islands - Dramatic landscapes. 5) Kotor, Montenegro - Medieval coastal town.",
  accommodation: "Top luxury hotels: 1) Burj Al Arab, Dubai - 7-star experience. 2) Four Seasons Bali - Ultimate relaxation. 3) Ritz Paris - Historic elegance. 4) Aman Tokyo - Minimalist luxury. 5) Belmond Hotel Cipriani, Venice - Classic glamour.",
  food: "Must-try local experiences: 1) Street food tours in Bangkok. 2) Cooking classes in Tuscany. 3) Wine tasting in Bordeaux. 4) Sushi making in Tokyo. 5) Tapas hopping in Barcelona. 6) Food markets in Istanbul.",
  flights: "Flight booking strategies: 1) Use incognito mode when searching. 2) Compare multiple booking sites. 3) Consider budget airlines for short flights. 4) Book Tuesday/Wednesday for better prices. 5) Set price alerts for your routes. 6) Be flexible with dates."
}

export default function TravelMateAIPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m TravelMate AI, your personal travel assistant. I can help you with destination recommendations, itinerary planning, travel tips, and much more. How can I assist you today?',
      timestamp: new Date().toISOString()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(inputMessage),
        timestamp: new Date().toISOString(),
        recommendations: [
          {
            id: '1',
            type: 'recommendation',
            content: 'Based on your query, here are some personalized recommendations...',
            timestamp: new Date().toISOString()
          }
        ]
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const generateAIResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase()
    
    // Check for keywords and return appropriate responses
    if (lowerMessage.includes('destination') || lowerMessage.includes('where')) {
      return sampleResponses.destinations
    } else if (lowerMessage.includes('budget') || lowerMessage.includes('cheap') || lowerMessage.includes('money')) {
      return sampleResponses.budget
    } else if (lowerMessage.includes('hidden') || lowerMessage.includes('gems')) {
      return sampleResponses.attractions
    } else if (lowerMessage.includes('hotel') || lowerMessage.includes('luxury')) {
      return sampleResponses.accommodation
    } else if (lowerMessage.includes('food') || lowerMessage.includes('eat')) {
      return sampleResponses.food
    } else if (lowerMessage.includes('flight') || lowerMessage.includes('airplane')) {
      return sampleResponses.flights
    } else {
      return "I'd be happy to help you with your travel planning! Could you be more specific about what you're looking for? I can assist with destinations, budget planning, accommodations, activities, and general travel advice."
    }
  }

  const handleQuickPrompt = (prompt: string) => {
    setInputMessage(prompt)
  }

  const handleFeedback = (messageId: string, helpful: boolean) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId && msg.recommendations
        ? {
            ...msg,
            recommendations: msg.recommendations.map(rec => ({
              ...rec,
              helpful
            }))
          }
        : msg
    ))
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Bot className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-blue-900">TravelMate AI</h1>
                <p className="text-gray-600">Your intelligent travel companion for personalized recommendations</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chat Interface */}
            <div className="lg:col-span-2">
              <Card className="h-[600px] flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center space-x-2">
                      <Sparkles className="h-5 w-5 text-blue-600" />
                      <span>AI Travel Assistant</span>
                    </CardTitle>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-1" />
                        Export
                      </Button>
                      <Button size="sm" variant="outline">
                        <RefreshCw className="h-4 w-4 mr-1" />
                        Clear
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col p-0">
                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-4 ${
                            message.type === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-white border border-gray-200'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs opacity-70">
                              {new Date(message.timestamp).toLocaleTimeString()}
                            </span>
                            {message.type === 'ai' && (
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => copyToClipboard(message.content)}
                                  className="h-6 w-6 p-0"
                                >
                                  <Copy className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleFeedback(message.id, true)}
                                  className="h-6 w-6 p-0 text-green-600"
                                >
                                  <ThumbsUp className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleFeedback(message.id, false)}
                                  className="h-6 w-6 p-0 text-red-600"
                                >
                                  <ThumbsDown className="h-3 w-3" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center space-x-2">
                            <RefreshCw className="h-4 w-4 animate-spin text-blue-600" />
                            <span className="text-sm text-gray-600">AI is thinking...</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Input */}
                  <div className="border-t border-gray-200 p-4">
                    <div className="flex space-x-2">
                      <Textarea
                        placeholder="Ask me anything about travel..."
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault()
                            handleSendMessage()
                          }
                        }}
                        className="flex-1 min-h-[60px] resize-none"
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={!inputMessage.trim() || isLoading}
                        className="bg-blue-600 hover:bg-blue-700 self-end"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Prompts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Lightbulb className="h-5 w-5 text-blue-600" />
                    <span>Quick Prompts</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {quickPrompts.map((prompt, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="w-full justify-start text-left h-auto p-3"
                        onClick={() => handleQuickPrompt(prompt.text)}
                      >
                        <div className="flex items-center space-x-2">
                          <div className="text-blue-600">{prompt.icon}</div>
                          <span className="text-sm">{prompt.text}</span>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* AI Capabilities */}
              <Card>
                <CardHeader>
                  <CardTitle>AI Capabilities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Globe className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">Destination Insights</p>
                        <p className="text-xs text-gray-600">Personalized recommendations</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">Itinerary Planning</p>
                        <p className="text-xs text-gray-600">Day-by-day suggestions</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <DollarSign className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">Budget Optimization</p>
                        <p className="text-xs text-gray-600">Cost-saving tips</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">Local Experiences</p>
                        <p className="text-xs text-gray-600">Authentic activities</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">Real-time Updates</p>
                        <p className="text-xs text-gray-600">Travel advisories</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Popular Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>Popular Topics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                      Adventure Travel
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                      Family Trips
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                      Romantic Getaways
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                      Business Travel
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                      Solo Travel
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                      Luxury Travel
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                      Eco-Tourism
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                      Food & Wine
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}