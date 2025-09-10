'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Hotel, Store } from 'lucide-react'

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
  { id: 'liquor', name: 'Liquor Store', icon: Store },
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

export default function BusinessPage() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState<'retail' | 'hospitality' | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleSubcategorySelect = (category: 'retail' | 'hospitality', subcategory: string) => {
    setIsTransitioning(true)
    
    // Store selection in sessionStorage
    sessionStorage.setItem('businessCategory', category)
    sessionStorage.setItem('businessSubcategory', subcategory)
    
    setTimeout(() => {
      router.push('/business/details')
    }, 300)
  }

  const handleCategorySelect = (category: 'retail' | 'hospitality') => {
    setSelectedCategory(category)
  }

  const handleBack = () => {
    setSelectedCategory(null)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 max-w-6xl mx-auto">
      <AnimatePresence mode="wait">
        {!selectedCategory ? (
          <motion.div
            key="main"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full text-center"
          >
            <h1 className="text-5xl font-bold mb-12 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent">
              Tailored to your business needs
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <motion.button
                onClick={() => handleCategorySelect('retail')}
                className="group relative p-8 rounded-2xl border-2 border-gray-200 hover:border-[#3264B7] transition-all duration-300 hover:shadow-xl bg-white"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Store className="w-16 h-16 mb-4 text-[#3264B7] mx-auto" />
                <h2 className="text-2xl font-semibold mb-2">Retail Store</h2>
                <p className="text-gray-600">Browse categories for retail businesses</p>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-hover:text-[#3264B7] transition-colors" />
              </motion.button>

              <motion.button
                onClick={() => handleCategorySelect('hospitality')}
                className="group relative p-8 rounded-2xl border-2 border-gray-200 hover:border-[#3264B7] transition-all duration-300 hover:shadow-xl bg-white"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Hotel className="w-16 h-16 mb-4 text-[#3264B7] mx-auto" />
                <h2 className="text-2xl font-semibold mb-2">Hospitality</h2>
                <p className="text-gray-600">Solutions for hotels, inns, motels & resorts</p>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-hover:text-[#3264B7] transition-colors" />
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <button
              onClick={handleBack}
              className="mb-6 text-[#3264B7] hover:text-[#4CAF50] transition-colors flex items-center gap-2"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
              Back to categories
            </button>

            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent">
              {selectedCategory === 'retail' ? 'Select Your Retail Type' : 'Select Your Hospitality Type'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(selectedCategory === 'retail' ? retailSubcategories : hospitalitySubcategories).map((subcategory) => {
                const Icon = subcategory.icon
                return (
                  <motion.button
                    key={subcategory.id}
                    onClick={() => handleSubcategorySelect(selectedCategory, subcategory.id)}
                    className={`group p-6 rounded-xl border-2 border-gray-200 hover:border-[#3264B7] transition-all duration-300 hover:shadow-lg text-left bg-white ${
                      isTransitioning ? 'pointer-events-none' : ''
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="w-6 h-6 text-[#3264B7] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 group-hover:text-[#3264B7] transition-colors">
                        {subcategory.name}
                      </span>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}