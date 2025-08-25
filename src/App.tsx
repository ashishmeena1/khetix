import React, { useState } from 'react';

import {
  Cloud,
  Sun,
  Thermometer,
  Droplets,
  Wind,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Wheat,
  Sprout,
  Package
} from 'lucide-react';

interface CropPrice {
  id: number;
  name: string;
  price: number;
  unit: string;
  change: number;
  trend: 'up' | 'down';
}

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

const cropPrices: CropPrice[] = [
  { id: 1, name: 'Wheat', price: 2150, unit: 'per quintal', change: 5.2, trend: 'up' },
  { id: 2, name: 'Rice', price: 1980, unit: 'per quintal', change: -2.1, trend: 'down' },
  { id: 3, name: 'Corn', price: 1850, unit: 'per quintal', change: 3.8, trend: 'up' },
  { id: 4, name: 'Sugarcane', price: 350, unit: 'per quintal', change: 1.5, trend: 'up' },
  { id: 5, name: 'Cotton', price: 5200, unit: 'per quintal', change: -1.8, trend: 'down' },
  { id: 6, name: 'Soybean', price: 4100, unit: 'per quintal', change: 4.2, trend: 'up' },
];

const products: Product[] = [
  { id: 1, name: 'Premium Seeds Pack', price: 1299, image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=300', category: 'Seeds', rating: 4.8 },
  { id: 2, name: 'Organic Fertilizer', price: 899, image: 'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg?auto=compress&cs=tinysrgb&w=300', category: 'Fertilizers', rating: 4.6 },
  { id: 3, name: 'Irrigation Equipment', price: 15999, image: 'https://images.pexels.com/photos/1486861/pexels-photo-1486861.jpeg?auto=compress&cs=tinysrgb&w=300', category: 'Equipment', rating: 4.9 },
  { id: 4, name: 'Plant Protection Kit', price: 2499, image: 'https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg?auto=compress&cs=tinysrgb&w=300', category: 'Protection', rating: 4.7 },
  { id: 5, name: 'Soil Testing Kit', price: 799, image: 'https://images.pexels.com/photos/1416530/pexels-photo-1416530.jpeg?auto=compress&cs=tinysrgb&w=300', category: 'Testing', rating: 4.5 },
  { id: 6, name: 'Harvesting Tools', price: 3299, image: 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=300', category: 'Tools', rating: 4.8 },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  // console.log(sherry)
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Wheat className="h-8 w-8 text-green-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900 cursor-pointer">KhetiX</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#home" className="text-gray-900 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">Home</a>
                <a href="#weather" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">Weather</a>
                <a href="#prices" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">Crop Prices</a>
                <a href="#marketplace" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">Marketplace</a>
                <a href="#contact" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">Contact</a>
              </div>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#home" className="text-gray-900 hover:text-green-600 block px-3 py-2 text-base font-medium">Home</a>
              <a href="#weather" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">Weather</a>
              <a href="#prices" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">Crop Prices</a>
              <a href="#marketplace" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">Marketplace</a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 ">
                Empowering Farmers with<br/>
                <span className=" w-full relative">
                 Smart Agriculture</span>
              </h2>
              <p className="text-xl mb-8 text-green-100">
                Get real-time weather updates, live crop prices, and access to quality agricultural products - all in one platform designed for modern farmers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                  Get Started
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-700 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Modern farming"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center">
                  <Sprout className="h-8 w-8 text-green-600 mr-2" />
                  <div>
                    <div className="text-sm text-gray-600">Growth Rate</div>
                    <div className="text-lg font-bold text-gray-900">+23.5%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weather Section */}
      <section id="weather" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Weather Information</h2>
            <p className="text-xl text-gray-600">Stay informed with accurate weather forecasts tailored for farming</p>

          </div>

          <div className="grid md:grid-cols-3 gap-8 transition-all">
            {/* Current Weather */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-3xl hover:border-[0.5px] hover:border-gray-300 group transition-all">
              <div className="flex justify-center mb-4">
                <Sun className="h-16 w-16 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Today</h3>
              <div className="text-4xl font-bold text-gray-900 mb-4">28°C</div>
              <p className="text-gray-600">Sunny & Clear</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="flex items-center justify-center">
                  <Droplets className="h-4 w-4 text-blue-500 mr-2" />
                  <span className="text-sm text-gray-600">65%</span>
                </div>
                <div className="flex items-center justify-center">
                  <Wind className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-600">12 km/h</span>
                </div>
              </div>
            </div>

            {/* Tomorrow */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="flex justify-center mb-4">
                <Cloud className="h-16 w-16 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Tomorrow</h3>
              <div className="text-4xl font-bold text-gray-900 mb-4">25°C</div>
              <p className="text-gray-600">Partly Cloudy</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="flex items-center justify-center">
                  <Droplets className="h-4 w-4 text-blue-500 mr-2" />
                  <span className="text-sm text-gray-600">75%</span>
                </div>
                <div className="flex items-center justify-center">
                  <Wind className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-600">8 km/h</span>
                </div>
              </div>
            </div>

            {/* Day After */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="flex justify-center mb-4">
                <Droplets className="h-16 w-16 text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Day After</h3>
              <div className="text-4xl font-bold text-gray-900 mb-4">22°C</div>
              <p className="text-gray-600">Light Rain</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="flex items-center justify-center">
                  <Droplets className="h-4 w-4 text-blue-500 mr-2" />
                  <span className="text-sm text-gray-600">90%</span>
                </div>
                <div className="flex items-center justify-center">
                  <Wind className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-600">15 km/h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crop Prices Section */}
      <section id="prices" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Live Crop Prices</h2>
            <p className="text-xl text-gray-600">Stay updated with real-time market prices for your crops</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 bg-green-600">
              <h3 className="text-xl font-semibold text-white">Market Rates (₹)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crop</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Change</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {cropPrices.map((crop) => (
                    <tr key={crop.id} className="hover:bg-gray-200 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{crop.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">₹{crop.price.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{crop.unit}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-medium ${crop.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {crop.trend === 'up' ? '+' : ''}{crop.change}%
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {crop.trend === 'up' ? (
                          <TrendingUp className="h-5 w-5 text-green-600" />
                        ) : (
                          <TrendingDown className="h-5 w-5 text-red-600" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Section */}
      <section id="marketplace" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Agricultural Marketplace</h2>
            <p className="text-xl text-gray-600 text-opacity-50">Quality products for modern farming at competitive prices</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      {product.category}
                    </span>
                    <div className="flex items-center">
                      <span className="text-yellow-400 mr-1">★</span>
                      <span className="text-sm text-gray-600">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-green-600">₹{product.price.toLocaleString()}</span>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-xl text-gray-600">We're here to support your farming journey</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600">+91 98765 43210</p>
              <p className="text-gray-600">Available 24/7</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600">support@khetix.com</p>
              <p className="text-gray-600">Quick response guaranteed</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600">Agricultural Hub</p>
              <p className="text-gray-600">New Delhi, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Wheat className="h-8 w-8 text-green-400 mr-2" />
                <h3 className="text-2xl font-bold">Khetix</h3>
              </div>
              <p className="text-gray-400">
                Empowering farmers with technology-driven solutions for better agriculture and higher yields.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-green-400 transition-colors">Weather Forecasting</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Crop Price Tracking</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Product Marketplace</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Farming Consultation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-green-400 transition-colors">Farming Tips</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Market Analysis</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Seasonal Guide</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Success Stories</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-green-400 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Khetix. All rights reserved. Made with ❤️ for farmers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;