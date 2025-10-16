import { Plane, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Plane className="h-8 w-8 text-blue-300" />
              <span className="text-xl font-bold">TRAVELMATE</span>
            </div>
            <p className="text-blue-200 mb-4">
              Your trusted companion for unforgettable travel experiences. Plan, book, and explore with confidence.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer" />
              <Twitter className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer" />
              <Instagram className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/trip-planner" className="text-blue-200 hover:text-white">Trip Planner</a></li>
              <li><a href="/my-bookings" className="text-blue-200 hover:text-white">My Bookings</a></li>
              <li><a href="/maps" className="text-blue-200 hover:text-white">Maps</a></li>
              <li><a href="/travelmate-ai" className="text-blue-200 hover:text-white">TravelMate AI</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-300" />
                <span className="text-blue-200">info@travelmate.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-300" />
                <span className="text-blue-200">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-300" />
                <span className="text-blue-200">New York, NY</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-blue-200">
            © 2024 TRAVELMATE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}