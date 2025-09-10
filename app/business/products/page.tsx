'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import { motion } from 'framer-motion'
import { ChevronRight, Package, ShoppingCart, Star } from 'lucide-react'

// Sample candy and confectionery products data
const candyProducts = [
  {
    id: 1,
    name: "Hershey's Milk Chocolate Bar",
    category: 'Chocolate',
    price: '$1.49',
    popularity: 95,
    description: 'Classic American milk chocolate bar',
    image: '🍫',
    trend: 'stable'
  },
  {
    id: 2,
    name: 'Skittles Original',
    category: 'Fruit Candy',
    price: '$1.99',
    popularity: 92,
    description: 'Taste the rainbow - fruity candy',
    image: '🌈',
    trend: 'up'
  },
  {
    id: 3,
    name: "Reese's Peanut Butter Cups",
    category: 'Chocolate',
    price: '$1.79',
    popularity: 94,
    description: 'Perfect combination of chocolate and peanut butter',
    image: '🥜',
    trend: 'up'
  },
  {
    id: 4,
    name: 'Sour Patch Kids',
    category: 'Sour Candy',
    price: '$2.29',
    popularity: 88,
    description: 'Sour then sweet gummy candy',
    image: '😋',
    trend: 'up'
  },
  {
    id: 5,
    name: 'M&Ms Peanut',
    category: 'Chocolate',
    price: '$2.49',
    popularity: 91,
    description: 'Colorful candy-coated chocolate with peanuts',
    image: '🟡',
    trend: 'stable'
  },
  {
    id: 6,
    name: 'Twix',
    category: 'Chocolate',
    price: '$1.59',
    popularity: 87,
    description: 'Cookie, caramel, and chocolate',
    image: '🍪',
    trend: 'down'
  },
  {
    id: 7,
    name: 'Haribo Gold Bears',
    category: 'Gummy Candy',
    price: '$2.99',
    popularity: 89,
    description: 'Original gummy bears',
    image: '🐻',
    trend: 'up'
  },
  {
    id: 8,
    name: 'Kit Kat',
    category: 'Chocolate',
    price: '$1.39',
    popularity: 90,
    description: 'Break me off a piece',
    image: '🍫',
    trend: 'stable'
  }
]

export default function ProductsPage() {
  const router = useRouter()
  const [userDetails, setUserDetails] = useState<{ category?: string; subcategory?: string; email?: string; zipcode?: string }>({})
  const [sortedProducts, setSortedProducts] = useState(candyProducts)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Get user details from sessionStorage
    const category = sessionStorage.getItem('businessCategory')
    const subcategory = sessionStorage.getItem('businessSubcategory')
    const email = sessionStorage.getItem('userEmail')
    const zipcode = sessionStorage.getItem('userZipcode')

    if (!category || !subcategory || !email || !zipcode) {
      router.push('/business')
      return
    }

    setUserDetails({ category, subcategory, email, zipcode })
    
    // Simulate loading
    setTimeout(() => {
      // Sort products by popularity
      setSortedProducts([...candyProducts].sort((a, b) => b.popularity - a.popularity))
      setIsLoading(false)
    }, 1000)
  }, [router])

  const handleBack = () => {
    router.push('/business/details')
  }

  const handleStartOver = () => {
    // Clear session storage
    sessionStorage.removeItem('businessCategory')
    sessionStorage.removeItem('businessSubcategory')
    sessionStorage.removeItem('userEmail')
    sessionStorage.removeItem('userZipcode')
    router.push('/business')
  }

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return '📈'
    if (trend === 'down') return '📉'
    return '➡️'
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-[#3264B7] border-t-transparent rounded-full"
        />
        <p className="mt-4 text-gray-600">Loading personalized recommendations...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-6">
          <button
            onClick={handleBack}
            className="mb-3 text-[#3264B7] hover:text-[#4CAF50] transition-colors flex items-center gap-2 text-sm"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Back to details
          </button>

          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent">
                High-Selling Candy & Confectionery
              </h1>
              <p className="text-gray-600 text-base sm:text-lg">
                Top products for {userDetails.zipcode} area
              </p>
            </div>
            <button
              onClick={handleStartOver}
              className="text-sm text-[#3264B7] hover:text-[#4CAF50] transition-colors underline whitespace-nowrap"
            >
              Start Over
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {sortedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg sm:rounded-xl border-2 border-gray-200 hover:border-[#3264B7] transition-all duration-300 hover:shadow-xl p-3 sm:p-4 lg:p-5"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="text-3xl sm:text-4xl lg:text-5xl">{product.image}</div>
                <div className="flex items-center gap-1 text-xs sm:text-sm text-gray-600">
                  <span>{getTrendIcon(product.trend)}</span>
                  <span className="font-medium">{product.popularity}%</span>
                </div>
              </div>
              
              <h3 className="font-semibold text-sm sm:text-base lg:text-lg mb-1 line-clamp-2">{product.name}</h3>
              <p className="text-xs sm:text-sm text-gray-500 mb-1">{product.category}</p>
              <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <span className="text-lg sm:text-xl lg:text-2xl font-bold text-[#3264B7]">{product.price}</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs sm:text-sm text-gray-600">Popular</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-3 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] text-white py-1.5 sm:py-2 px-3 sm:px-4 rounded-md sm:rounded-lg text-xs sm:text-sm lg:text-base font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-1 sm:gap-2"
              >
                <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
                Add to Order
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 p-6 bg-gray-50 rounded-xl"
        >
          <div className="flex items-start gap-4">
            <Package className="w-8 h-8 text-[#3264B7] flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg mb-2">Bulk Ordering Available</h3>
              <p className="text-gray-600">
                These products are available for wholesale ordering. Contact your BoxNCase representative for bulk pricing and special deals tailored to your {userDetails.subcategory?.replace(/-/g, ' ')} business.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}