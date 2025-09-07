'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

import { Apple, Coffee, Cookie, IceCream, Package, Pizza, Salad, Sandwich, ShoppingCart, Store, TrendingUp, Users, Zap } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Waves } from '@/components/ui/waves'

const allExampleMessages = [
  {
    heading: 'Best selling office snacks',
    message: 'Show me best-selling snacks for offices.',
    icon: Package
  },
  {
    heading: 'Trending Mediterranean items this month',
    message: 'Popular Mediterranean items this month?',
    icon: TrendingUp
  },
  {
    heading: 'New arrivals in specialty cheeses',
    message: 'New arrivals in specialty cheeses.',
    icon: ShoppingCart
  },
  {
    heading: 'Bulk snacks for summer camps',
    message: 'Kid-friendly bulk snacks for camps.',
    icon: Users
  },
  {
    heading: 'Premium coffee brands in bulk',
    message: 'What coffee brands do you carry in bulk?',
    icon: Coffee
  },
  {
    heading: 'Wholesale pizza ingredients and supplies',
    message: 'Show me wholesale pizza ingredients and supplies.',
    icon: Pizza
  },
  {
    heading: 'Fresh salad greens bulk deals',
    message: 'Best deals on bulk salad greens and vegetables.',
    icon: Salad
  },
  {
    heading: 'Essential bakery supplies for wholesale',
    message: 'What bakery supplies are available for wholesale?',
    icon: Cookie
  },
  {
    heading: 'Organic produce in bulk quantities',
    message: 'Show me organic fruits and vegetables in bulk.',
    icon: Apple
  },
  {
    heading: 'Complete sandwich station setup essentials',
    message: 'Everything needed for a sandwich station setup.',
    icon: Sandwich
  },
  {
    heading: 'Frozen desserts for bulk orders',
    message: 'What frozen desserts do you offer in bulk?',
    icon: IceCream
  },
  {
    heading: 'Essential supplies for catering businesses',
    message: 'Essential items for catering businesses.',
    icon: Package
  }
]

const rotatingMessagesButton1 = [
  {
    heading: 'Quick-turn pantry staples for corner stores',
    message: 'Show me quick-turn pantry staples for corner stores.',
    icon: Store
  },
  {
    heading: 'New arrivals already trending in c-stores',
    message: 'What new arrivals are trending in convenience stores?',
    icon: Store
  }
]

const rotatingMessagesButton2 = [
  {
    heading: 'Countertop bestsellers in mixed cases',
    message: 'Show me countertop bestsellers available in mixed cases.',
    icon: Zap
  },
  {
    heading: 'Trending single-serve drinks that turn fast',
    message: 'What single-serve drinks are trending and turning fast?',
    icon: Zap
  }
]

export function EmptyScreen({
  submitMessage,
  className
}: {
  submitMessage: (message: string) => void
  className?: string
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [rotatingIndex1, setRotatingIndex1] = useState(0)
  const [rotatingIndex2, setRotatingIndex2] = useState(0)
  const [isRotatingAnimating, setIsRotatingAnimating] = useState(false)

  const getCurrentMessages = () => {
    const messages = []
    for (let i = 0; i < 4; i++) {
      messages.push(allExampleMessages[(currentIndex + i) % allExampleMessages.length])
    }
    return messages
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 4) % allExampleMessages.length)
        setTimeout(() => {
          setIsAnimating(false)
        }, 50)
      }, 300)
    }, 5000) // Rotate every 5 seconds

    return () => clearInterval(interval)
  }, [])

  // Rotation for the two new buttons
  useEffect(() => {
    const interval = setInterval(() => {
      setIsRotatingAnimating(true)
      
      setTimeout(() => {
        setRotatingIndex1((prev) => (prev + 1) % rotatingMessagesButton1.length)
        setRotatingIndex2((prev) => (prev + 1) % rotatingMessagesButton2.length)
        setTimeout(() => {
          setIsRotatingAnimating(false)
        }, 50)
      }, 300)
    }, 5000) // Rotate every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`relative w-full max-w-3xl mx-auto px-6 py-6 md:px-8 md:py-8 ${className}`}>
      <div className="text-center mb-6">
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent leading-normal pb-1">
          Meet Your Culinary Copilot
        </h1>
        
        <p className="mx-auto mb-8 max-w-2xl text-base text-muted-foreground">
          Discover bulk food products, explore specialty items, and get personalized recommendations for your business
        </p>
      </div>

      <div className="w-full">
        <h3 className="mb-4 text-sm font-medium text-muted-foreground text-center">
          Try asking me:
        </h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {getCurrentMessages().map((message, index) => {
            const Icon = message.icon
            return (
              <Button
                key={index}
                variant="outline"
                className="h-auto p-4 justify-center hover:bg-accent/80 bg-background/50 min-w-0 w-full relative overflow-hidden"
                onClick={async () => {
                  submitMessage(message.message)
                }}
              >
                <div 
                  className={`flex items-center justify-start max-w-xs mx-auto transition-all duration-300 ${
                    isAnimating ? 'opacity-0 translate-x-8' : 'opacity-100 translate-x-0'
                  }`}
                >
                  <Icon size={20} className="mr-2 text-muted-foreground shrink-0" />
                  <span className="text-sm text-muted-foreground text-left">
                    {message.heading}
                  </span>
                </div>
              </Button>
            )
          })}
        </div>
        
        {/* Two additional rotating buttons */}
        <div className="grid gap-2 sm:grid-cols-2 mt-2">
          <Button
            variant="outline"
            className="h-auto p-4 justify-center hover:bg-accent/80 bg-background/50 min-w-0 w-full relative overflow-hidden"
            onClick={async () => {
              submitMessage(rotatingMessagesButton1[rotatingIndex1].message)
            }}
          >
            <div 
              className={`flex items-center justify-start max-w-xs mx-auto transition-all duration-300 ${
                isRotatingAnimating ? 'opacity-0 translate-x-8' : 'opacity-100 translate-x-0'
              }`}
            >
              <Store size={20} className="mr-2 text-muted-foreground shrink-0" />
              <span className="text-sm text-muted-foreground text-left">
                {rotatingMessagesButton1[rotatingIndex1].heading}
              </span>
            </div>
          </Button>
          
          <Button
            variant="outline"
            className="h-auto p-4 justify-center hover:bg-accent/80 bg-background/50 min-w-0 w-full relative overflow-hidden"
            onClick={async () => {
              submitMessage(rotatingMessagesButton2[rotatingIndex2].message)
            }}
          >
            <div 
              className={`flex items-center justify-start max-w-xs mx-auto transition-all duration-300 ${
                isRotatingAnimating ? 'opacity-0 translate-x-8' : 'opacity-100 translate-x-0'
              }`}
            >
              <Zap size={20} className="mr-2 text-muted-foreground shrink-0" />
              <span className="text-sm text-muted-foreground text-left">
                {rotatingMessagesButton2[rotatingIndex2].heading}
              </span>
            </div>
          </Button>
        </div>
      </div>
    </div>
  )
}
