'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

import { ChefHat, Package, ShoppingCart, TrendingUp, Users, Coffee, Pizza, Salad, Cookie, Apple, Sandwich, IceCream } from 'lucide-react'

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
  const [displayMessages, setDisplayMessages] = useState(() => {
    return allExampleMessages.slice(0, 4)
  })
  const [key, setKey] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const newIndex = (prev + 4) % allExampleMessages.length
        const newMessages = []
        for (let i = 0; i < 4; i++) {
          newMessages.push(allExampleMessages[(newIndex + i) % allExampleMessages.length])
        }
        setDisplayMessages(newMessages)
        setKey(k => k + 1) // Force re-render with new key
        return newIndex
      })
    }, 4000) // Rotate every 4 seconds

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
        
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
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
        <div className="relative overflow-hidden h-[220px] sm:h-[110px]">
          <div 
            key={key}
            className="grid gap-2 sm:grid-cols-2 animate-slide-in"
          >
            {displayMessages.map((message, index) => {
              const Icon = message.icon
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto p-4 justify-start text-left hover:bg-accent/80 bg-background/50 min-w-0 w-full"
                  onClick={async () => {
                    submitMessage(message.message)
                  }}
                >
                  <Icon size={20} className="mr-3 text-primary shrink-0" />
                  <span className="text-sm truncate">{message.heading}</span>
                </Button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
