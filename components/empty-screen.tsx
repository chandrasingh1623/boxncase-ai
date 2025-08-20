import Image from 'next/image'

import { ArrowRight, BookOpen, ChefHat, Search, Utensils } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Waves } from '@/components/ui/waves'

const exampleMessages = [
  {
    heading: 'Find me a quick pasta recipe',
    message: 'Find me a quick pasta recipe for dinner',
    icon: Utensils
  },
  {
    heading: 'What can I make with chicken and rice?',
    message: 'What can I make with chicken and rice?',
    icon: ChefHat
  },
  {
    heading: 'Explain different cooking techniques',
    message: 'Explain different cooking techniques like sautéing, braising, and roasting',
    icon: BookOpen
  },
  {
    heading: 'Search for vegan dessert recipes',
    message: 'Search for easy vegan dessert recipes',
    icon: Search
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
      
      {/* BNC Triangle Logo */}
      <div className="absolute top-4 left-4 z-20">
        <Image 
          src="/bnctriangle.png" 
          alt="BNC Logo" 
          width={60} 
          height={60}
          className="object-contain"
        />
      </div>
      
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="w-full max-w-3xl mx-auto mb-24">
          <div className="backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl p-8 md:p-12 relative">
            {/* Powered by BNC */}
            <div className="absolute top-4 right-4 flex items-center gap-2 text-xs text-muted-foreground">
              <span>Powered by</span>
              <Image 
                src="/bnclogo.png" 
                alt="BNC" 
                width={40} 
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
                Discover recipes, explore cooking techniques, and get personalized culinary assistance powered by AI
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
