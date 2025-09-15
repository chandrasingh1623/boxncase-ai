'use client'

import { useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Hotel, Mail, MapPin, Package, ShoppingCart, Store } from 'lucide-react'

import { Button } from '@/components/ui/button'

const retailSubcategories = [
  { id: 'convenience', name: 'Convenience Store', icon: Store },
  { id: 'gas-station', name: 'Gasoline Station', icon: Store },
  { id: 'meat-market', name: 'Meat Market', icon: Store },
  { id: 'deli', name: 'Delicatessen w/grocery', icon: Store },
  { id: 'grocery', name: 'Grocery Store', icon: Store },
  { id: 'newsstand', name: 'Newsstand, Stationery, Tobacco, Candy Store', icon: Store },
  { id: 'produce', name: 'Produce Market', icon: Store },
  { id: 'wic', name: 'WIC Store', icon: Store },
  { id: 'discount', name: 'Discount Store (Dollar)', icon: Store },
  { id: 'grocery-prepared', name: 'Grocery w/Prepared Food', icon: Store },
  { id: 'fish', name: 'Fish Market', icon: Store },
  { id: 'pharmacy', name: 'Pharmacy', icon: Store },
  { id: 'variety', name: 'Variety/Hardware Store', icon: Store },
  { id: 'pet', name: 'Pet Store or Veterinarian', icon: Store },
  { id: 'other', name: 'Other Retail or Service', icon: Store },
]

const hospitalitySubcategories = [
  { id: 'hotel', name: 'Hotel', icon: Hotel },
  { id: 'inn', name: 'Inn', icon: Hotel },
  { id: 'motel', name: 'Motel', icon: Hotel },
  { id: 'resort', name: 'Resort', icon: Hotel },
]

// Candy and confectionery products with actual BoxNCase links
const candyProducts = [
  {
    id: 1,
    name: "Hershey's Milk Chocolate Bar",
    category: 'Chocolate',
    price: '$1.55',
    popularity: 95,
    description: '1.55 oz classic chocolate bar',
    sku: 'HSY-MLK-155',
    trend: 'stable',
    link: 'https://boxncase.com/products/hersheys-milk-chocolate-1-55-oz-bar'
  },
  {
    id: 2,
    name: 'Skittles Original Theater Box',
    category: 'Fruit Candy',
    price: '$2.49',
    popularity: 92,
    description: '3.5 oz theater box',
    sku: 'SKT-THB-350',
    trend: 'up',
    link: 'https://boxncase.com/collections/peg-bags-theater-boxes-bulk/products/skittles-original-3-5-oz-theater-box-1'
  },
  {
    id: 3,
    name: "Reese's PB Cups King Size",
    category: 'Chocolate',
    price: '$2.89',
    popularity: 94,
    description: '2.8 oz king size pack',
    sku: 'RSE-KNG-280',
    trend: 'up',
    link: 'https://boxncase.com/products/reeses-peanut-butter-cups-2-8-oz-king-size'
  },
  {
    id: 4,
    name: 'Sour Patch Kids Peg Bag',
    category: 'Sour Candy',
    price: '$2.99',
    popularity: 88,
    description: '3.5 oz peg bag',
    sku: 'SPK-PEG-350',
    trend: 'up',
    link: 'https://boxncase.com/products/pdc-clear-window-bag-sour-patch-kids-peg-bag-3-5-oz-1'
  },
  {
    id: 5,
    name: 'M&Ms Peanut Butter Pouch',
    category: 'Chocolate',
    price: '$19.99',
    popularity: 91,
    description: '34 oz bulk pouch',
    sku: 'MMS-PBT-340',
    trend: 'stable',
    link: 'https://boxncase.com/products/m-ms-peanut-butter-34-oz-pouch'
  },
  {
    id: 6,
    name: 'Kit Kat Minis Share Size',
    category: 'Chocolate',
    price: '$2.49',
    popularity: 90,
    description: '2.2 oz share size',
    sku: 'KTK-MIN-220',
    trend: 'stable',
    link: 'https://boxncase.com/collections/gourmet-bars-gifts-specialty-impulse-candy/products/kitkat-minis-share-size-2-2-oz'
  }
]

type View = 'category' | 'subcategory' | 'details' | 'products'

interface BusinessViewProps {
  onBack: () => void
}

export function BusinessView({ onBack }: BusinessViewProps) {
  const [currentView, setCurrentView] = useState<View>('category')
  const [selectedCategory, setSelectedCategory] = useState<'retail' | 'hospitality' | null>(null)
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [zipcode, setZipcode] = useState('')
  const [errors, setErrors] = useState<{ email?: string; zipcode?: string }>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleCategorySelect = (category: 'retail' | 'hospitality') => {
    setSelectedCategory(category)
    setCurrentView('subcategory')
  }

  const handleSubcategorySelect = (subcategory: string) => {
    setSelectedSubcategory(subcategory)
    setCurrentView('details')
  }

  const handleBackButton = () => {
    if (currentView === 'products') {
      setCurrentView('details')
    } else if (currentView === 'details') {
      setCurrentView('subcategory')
    } else if (currentView === 'subcategory') {
      setCurrentView('category')
      setSelectedCategory(null)
    } else {
      onBack()
    }
  }

  const validateForm = () => {
    const newErrors: { email?: string; zipcode?: string } = {}
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    const zipcodeRegex = /^\d{5}(-\d{4})?$/
    if (!zipcode) {
      newErrors.zipcode = 'ZIP code is required'
    } else if (!zipcodeRegex.test(zipcode)) {
      newErrors.zipcode = 'Please enter a valid ZIP code'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    setIsLoading(true)
    setTimeout(() => {
      setCurrentView('products')
      setIsLoading(false)
    }, 500)
  }


  return (
    <div className="relative w-full max-w-3xl mx-auto px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8 h-full">

      <AnimatePresence mode="wait">
        {currentView === 'category' && (
          <motion.div
            key="category"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="pt-4"
          >
            <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent text-center">
              Tailored to your business needs
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.button
                onClick={() => handleCategorySelect('retail')}
                className="group relative p-6 rounded-xl border-2 border-gray-200 hover:border-[#3264B7] transition-all duration-300 hover:shadow-lg bg-white"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Store className="w-12 h-12 mb-3 text-[#3264B7] mx-auto" />
                <h2 className="text-xl font-semibold mb-1">Retail Store</h2>
                <p className="text-gray-600 text-sm">Browse categories for retail businesses</p>
              </motion.button>

              <motion.button
                onClick={() => handleCategorySelect('hospitality')}
                className="group relative p-6 rounded-xl border-2 border-gray-200 hover:border-[#3264B7] transition-all duration-300 hover:shadow-lg bg-white"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Hotel className="w-12 h-12 mb-3 text-[#3264B7] mx-auto" />
                <h2 className="text-xl font-semibold mb-1">Hospitality</h2>
                <p className="text-gray-600 text-sm">Solutions for hotels & resorts</p>
              </motion.button>
            </div>
          </motion.div>
        )}

        {currentView === 'subcategory' && selectedCategory && (
          <motion.div
            key="subcategory"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="pt-4 h-full flex flex-col max-h-full"
          >
            <h2 className="text-2xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent">
              Select Your {selectedCategory === 'retail' ? 'Retail' : 'Hospitality'} Type
            </h2>

            <div className="flex-1 overflow-hidden bg-gray-50 sm:bg-transparent rounded-lg sm:rounded-none p-2 sm:p-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 h-full max-h-[300px] sm:max-h-96 overflow-y-auto overflow-x-hidden px-1">
              {(selectedCategory === 'retail' ? retailSubcategories : hospitalitySubcategories).map((subcategory) => {
                const Icon = subcategory.icon
                return (
                  <motion.button
                    key={subcategory.id}
                    onClick={() => handleSubcategorySelect(subcategory.id)}
                    className="group p-4 rounded-lg border-2 border-gray-200 hover:border-[#3264B7] transition-all duration-300 hover:shadow-md text-left bg-white relative"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#3264B7] flex-shrink-0" />
                      <span className="text-sm text-gray-700 group-hover:text-[#3264B7] transition-colors">
                        {subcategory.name}
                      </span>
                    </div>
                  </motion.button>
                )
              })}
              </div>
            </div>
          </motion.div>
        )}

        {currentView === 'details' && (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="pt-4"
          >
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent">
              Almost there!
            </h2>
            <p className="text-gray-600 mb-6 text-sm">
              Enter your details to see personalized product recommendations
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3264B7] focus:border-transparent text-sm ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="your@email.com"
                    disabled={isLoading}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="zipcode" className="block text-sm font-medium text-gray-700 mb-1">
                  ZIP Code
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    id="zipcode"
                    value={zipcode}
                    onChange={(e) => setZipcode(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3264B7] focus:border-transparent text-sm ${
                      errors.zipcode ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="12345"
                    disabled={isLoading}
                  />
                </div>
                {errors.zipcode && (
                  <p className="mt-1 text-xs text-red-600">{errors.zipcode}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#3264B7] to-[#4CAF50] text-white py-2 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? 'Loading...' : 'Show Me Products'}
              </motion.button>
            </form>
          </motion.div>
        )}

        {currentView === 'products' && (
          <motion.div
            key="products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full flex flex-col h-full"
          >
            {/* Header section - fixed at top */}
            <div className="mb-3 sm:mb-4 pt-2">
              <h2 className="text-xl sm:text-lg font-bold mb-1 sm:mb-0.5 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent">
                High-Selling Candy & Confectionery
              </h2>
              <p className="text-gray-600 text-sm sm:text-xs">
                Top products for {zipcode} area
              </p>
            </div>

            {/* Products grid - scrollable */}
            <div className="flex-1 overflow-hidden bg-gray-50 sm:bg-transparent rounded-lg sm:rounded-none p-2 sm:p-0">
              <div className="h-full max-h-[calc(100%-60px)] sm:max-h-none overflow-y-auto -mx-2 px-2 min-h-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3 pb-4">
                {candyProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-lg border border-gray-200 hover:border-[#3264B7] transition-all duration-300 hover:shadow-md p-4 sm:p-3"
                  >
                    <div className="h-full flex flex-col">
                      {/* Product name and trend */}
                      <div className="mb-2 sm:mb-2">
                        <h3 className="font-semibold text-base sm:text-sm leading-tight">{product.name}</h3>
                        {product.trend === 'up' && (
                          <span className="text-xs text-green-600">↑ Trending</span>
                        )}
                      </div>
                      
                      {/* Category and description */}
                      <p className="text-sm sm:text-xs text-gray-500 mb-1">{product.category}</p>
                      <p className="text-sm sm:text-xs text-gray-600 mb-3 sm:mb-2 line-clamp-2">{product.description}</p>
                      
                      {/* SKU and popularity */}
                      <div className="text-sm sm:text-xs text-gray-500 mb-3 sm:mb-2">
                        <div>SKU: {product.sku}</div>
                        <div>{product.popularity}% popularity</div>
                      </div>
                      
                      {/* Price */}
                      <div className="mb-3 mt-auto">
                        <span className="text-xl sm:text-lg font-bold text-[#3264B7]">{product.price}</span>
                        <span className="text-sm sm:text-xs text-gray-500 ml-1">per unit</span>
                      </div>
                      
                      {/* CTA Button */}
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center py-2 sm:py-1.5 px-3 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] text-white rounded-md hover:opacity-90 transition-opacity text-sm sm:text-xs font-medium"
                      >
                        View Details →
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start gap-3">
                <Package className="w-5 h-5 text-[#3264B7] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-base sm:text-sm mb-1">Bulk Ordering Available</h3>
                  <p className="text-sm sm:text-xs text-gray-600">
                    Contact your BoxNCase representative for bulk pricing tailored to your business.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}