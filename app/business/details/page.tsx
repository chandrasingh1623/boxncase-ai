'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { motion } from 'framer-motion'
import { ChevronRight, Mail, MapPin } from 'lucide-react'

export default function BusinessDetailsPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [zipcode, setZipcode] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; zipcode?: string }>({})

  const validateForm = () => {
    const newErrors: { email?: string; zipcode?: string } = {}
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    // Zipcode validation (US format)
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
    
    setIsSubmitting(true)
    
    // Store user details in sessionStorage
    sessionStorage.setItem('userEmail', email)
    sessionStorage.setItem('userZipcode', zipcode)
    
    // Simulate API call
    setTimeout(() => {
      router.push('/business/products')
    }, 500)
  }

  const handleBack = () => {
    router.push('/business')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <button
          onClick={handleBack}
          className="mb-6 text-[#3264B7] hover:text-[#4CAF50] transition-colors flex items-center gap-2"
        >
          <ChevronRight className="w-5 h-5 rotate-180" />
          Back to selection
        </button>

        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent">
          Almost there!
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Enter your details to see personalized product recommendations
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3264B7] focus:border-transparent ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="your@email.com"
                disabled={isSubmitting}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="zipcode" className="block text-sm font-medium text-gray-700 mb-2">
              ZIP Code
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                id="zipcode"
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3264B7] focus:border-transparent ${
                  errors.zipcode ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="12345"
                disabled={isSubmitting}
              />
            </div>
            {errors.zipcode && (
              <p className="mt-1 text-sm text-red-600">{errors.zipcode}</p>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-[#3264B7] to-[#4CAF50] text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isSubmitting ? 'Loading...' : 'Show Me Products'}
          </motion.button>
        </form>

        <p className="mt-6 text-sm text-gray-500 text-center">
          We&apos;ll use this information to show you the best-selling products in your area
        </p>
      </motion.div>
    </div>
  )
}