'use client'

import { useState, useEffect, useRef } from 'react'
import { MapPin, Navigation, ZoomIn, ZoomOut, Layers } from 'lucide-react'

interface Location {
  id: string
  name: string
  type: 'hotel' | 'restaurant' | 'attraction' | 'transport' | 'shopping'
  lat: number
  lng: number
  rating: number
  price: string
  description: string
  address: string
  saved: boolean
}

interface InteractiveMapProps {
  locations: Location[]
  selectedLocation: Location | null
  onLocationClick: (location: Location) => void
  center: [number, number]
  zoom: number
  onZoomChange: (zoom: number) => void
  viewMode: 'standard' | 'satellite' | 'terrain'
}

export function InteractiveMap({
  locations,
  selectedLocation,
  onLocationClick,
  center,
  zoom,
  onZoomChange,
  viewMode
}: InteractiveMapProps) {
  const [mapCenter, setMapCenter] = useState(center)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [hoveredLocation, setHoveredLocation] = useState<Location | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  // Convert lat/lng to x/y coordinates for SVG
  const latLngToXY = (lat: number, lng: number, width: number, height: number) => {
    // Simple projection for Paris area
    const x = ((lng - 2.2) / 0.3) * width
    const y = ((49 - lat) / 0.3) * height
    return { x, y }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const deltaX = e.clientX - dragStart.x
      const deltaY = e.clientY - dragStart.y
      setMapCenter([
        mapCenter[0] - deltaY * 0.001,
        mapCenter[1] - deltaX * 0.001
      ])
      setDragStart({ x: e.clientX, y: e.clientY })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleZoomIn = () => {
    onZoomChange(Math.min(zoom + 1, 18))
  }

  const handleZoomOut = () => {
    onZoomChange(Math.max(zoom - 1, 1))
  }

  const getMapBackground = () => {
    switch (viewMode) {
      case 'satellite':
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      case 'terrain':
        return 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
      default:
        return 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)'
    }
  }

  const getLocationIcon = (type: string) => {
    switch (type) {
      case 'hotel':
        return '🏨'
      case 'restaurant':
        return '🍽️'
      case 'attraction':
        return '🎯'
      case 'transport':
        return '🚉'
      case 'shopping':
        return '🛍️'
      default:
        return '📍'
    }
  }

  const getLocationColor = (type: string) => {
    switch (type) {
      case 'hotel':
        return '#3b82f6'
      case 'restaurant':
        return '#f97316'
      case 'attraction':
        return '#a855f7'
      case 'transport':
        return '#22c55e'
      case 'shopping':
        return '#ec4899'
      default:
        return '#6b7280'
    }
  }

  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg">
      {/* Map Background */}
      <div 
        className="absolute inset-0"
        style={{ background: getMapBackground() }}
      />
      
      {/* SVG Map */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full cursor-move"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Grid lines for reference */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Location markers */}
        {locations.map((location) => {
          const { x, y } = latLngToXY(location.lat, location.lng, 800, 600)
          const isSelected = selectedLocation?.id === location.id
          const isHovered = hoveredLocation?.id === location.id
          
          return (
            <g key={location.id}>
              {/* Marker shadow */}
              <circle
                cx={x}
                cy={y + 2}
                r={isSelected ? 12 : 8}
                fill="rgba(0,0,0,0.2)"
              />
              
              {/* Marker circle */}
              <circle
                cx={x}
                cy={y}
                r={isSelected ? 12 : 8}
                fill={getLocationColor(location.type)}
                stroke="white"
                strokeWidth="2"
                className="cursor-pointer transition-all hover:scale-110"
                onClick={() => onLocationClick(location)}
                onMouseEnter={() => setHoveredLocation(location)}
                onMouseLeave={() => setHoveredLocation(null)}
              />
              
              {/* Location icon */}
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize="12"
                className="pointer-events-none select-none"
              >
                {getLocationIcon(location.type)}
              </text>
              
              {/* Popup for hovered location */}
              {isHovered && (
                <g>
                  <rect
                    x={x - 60}
                    y={y - 50}
                    width="120"
                    height="40"
                    fill="white"
                    stroke="#e5e7eb"
                    strokeWidth="1"
                    rx="4"
                  />
                  <text
                    x={x}
                    y={y - 30}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#1f2937"
                  >
                    {location.name}
                  </text>
                  <text
                    x={x}
                    y={y - 15}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#6b7280"
                  >
                    ⭐ {location.rating} • {location.price}
                  </text>
                </g>
              )}
            </g>
          )
        })}
      </svg>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <button
          onClick={handleZoomIn}
          className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-50 transition-colors"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-50 transition-colors"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <div className="bg-white p-2 rounded-lg shadow-md">
          <Layers className="h-4 w-4" />
        </div>
      </div>

      {/* Current Location Button */}
      <div className="absolute bottom-4 right-4">
        <button className="bg-blue-600 text-white p-3 rounded-lg shadow-md hover:bg-blue-700 transition-colors">
          <Navigation className="h-4 w-4" />
        </button>
      </div>

      {/* Map Attribution */}
      <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-xs text-gray-600">
        TRAVELMATE Maps
      </div>
    </div>
  )
}