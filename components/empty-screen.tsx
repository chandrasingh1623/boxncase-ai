import Image from 'next/image'

import { Package, ShoppingCart, TrendingUp, Users } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Waves } from '@/components/ui/waves'

const exampleMessages = [
  {
    heading: 'Show me best-selling snacks for offices.',
    message: 'Show me best-selling snacks for offices.',
    icon: Package
  },
  {
    heading: 'Popular Mediterranean items this month?',
    message: 'Popular Mediterranean items this month?',
    icon: TrendingUp
  },
  {
    heading: 'New arrivals in specialty cheeses.',
    message: 'New arrivals in specialty cheeses.',
    icon: ShoppingCart
  },
  {
    heading: 'Kid-friendly bulk snacks for camps.',
    message: 'Kid-friendly bulk snacks for camps.',
    icon: Users
  }
]

export function EmptyScreen({
  submitMessage,
  className
}: {
  submitMessage: (message: string) => void
  className?: string
}) {
  return (
    <div className={`absolute inset-0 mx-auto w-full transition-all ${className}`}>
      <Waves 
        lineColor="#3264B7"
        waveSpeedX={0.008}
        waveSpeedY={0.004}
        waveAmpX={30}
        waveAmpY={15}
        xGap={15}
        yGap={45}
        className="absolute inset-0"
      />
      
      {/* BNC Full Logo */}
      <div className="absolute top-4 left-4 z-20">
        <Image 
          src="/bnclogo.png" 
          alt="BoxNCase" 
          width={120} 
          height={40}
          className="object-contain"
        />
      </div>
      
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="w-full max-w-3xl mx-auto mb-24">
          <div className="backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl p-8 md:p-12 relative">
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
              <Package className="w-16 h-16 mx-auto mb-6 text-primary" />
              
              <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Your Wholesale Food Assistant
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
                {exampleMessages.map((message, index) => {
                  const Icon = message.icon
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-auto p-4 justify-start text-left hover:bg-accent/80 bg-background/50"
                      onClick={async () => {
                        submitMessage(message.message)
                      }}
                    >
                      <Icon size={20} className="mr-3 text-primary shrink-0" />
                      <span className="text-sm">{message.heading}</span>
                    </Button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
