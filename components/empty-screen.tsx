'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

import { Apple, ChefHat, Coffee, Cookie, IceCream,Package, Pizza, Salad, Sandwich, ShoppingCart, TrendingUp, Users } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Waves } from '@/components/ui/waves'

const allExampleMessages = [
  {
    heading: 'Best office snacks',
    message: 'Show me best-selling snacks for offices.',
    icon: Package
  },
  {
    heading: 'Mediterranean items',
    message: 'Popular Mediterranean items this month?',
    icon: TrendingUp
  },
  {
    heading: 'New specialty cheeses',
    message: 'New arrivals in specialty cheeses.',
    icon: ShoppingCart
  },
  {
    heading: 'Bulk snacks for camps',
    message: 'Kid-friendly bulk snacks for camps.',
    icon: Users
  },
  {
    heading: 'Coffee & beverages',
    message: 'What coffee brands do you carry in bulk?',
    icon: Coffee
  },
  {
    heading: 'Pizza supplies',
    message: 'Show me wholesale pizza ingredients and supplies.',
    icon: Pizza
  },
  {
    heading: 'Fresh salad greens',
    message: 'Best deals on bulk salad greens and vegetables.',
    icon: Salad
  },
  {
    heading: 'Bakery essentials',
    message: 'What bakery supplies are available for wholesale?',
    icon: Cookie
  },
  {
    heading: 'Organic produce',
    message: 'Show me organic fruits and vegetables in bulk.',
    icon: Apple
  },
  {
    heading: 'Sandwich station',
    message: 'Everything needed for a sandwich station setup.',
    icon: Sandwich
  },
  {
    heading: 'Frozen desserts',
    message: 'What frozen desserts do you offer in bulk?',
    icon: IceCream
  },
  {
    heading: 'Catering supplies',
    message: 'Essential items for catering businesses.',
    icon: Package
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

  return (
    <div className={`relative p-8 md:p-12 ${className}`}>
      {/* Powered by BNC */}
      <div className="absolute top-4 right-4 flex items-center gap-1 text-xs text-muted-foreground">
        <span>Powered by</span>
        <Image 
          src="/bnctriangle.png" 
          alt="BNC" 
          width={20} 
          height={20}
          className="object-contain"
        />
      </div>
      
      <div className="text-center mb-8">
        <ChefHat className="w-16 h-16 mx-auto mb-6 text-primary" />
        
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl bg-gradient-to-r from-[#3264B7] to-[#4CAF50] bg-clip-text text-transparent">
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
                className="h-auto p-4 justify-start text-left hover:bg-accent/80 bg-background/50 min-w-0 w-full relative overflow-hidden"
                onClick={async () => {
                  submitMessage(message.message)
                }}
              >
                <div 
                  className={`flex items-center w-full transition-all duration-300 ${
                    isAnimating ? 'opacity-0 translate-x-8' : 'opacity-100 translate-x-0'
                  }`}
                >
                  <Icon size={20} className="mr-3 text-primary shrink-0" />
                  <span className="text-sm truncate">
                    {message.heading}
                  </span>
                </div>
              </Button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
