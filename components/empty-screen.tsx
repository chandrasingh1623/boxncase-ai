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
        lineColor="hsl(var(--foreground) / 0.08)"
        waveSpeedX={0.008}
        waveSpeedY={0.004}
        waveAmpX={30}
        waveAmpY={15}
        xGap={15}
        yGap={45}
        className="absolute inset-0"
      />
      
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-32">
        <div className="max-w-3xl text-center mb-8">
          <ChefHat className="w-16 h-16 mx-auto mb-6 text-primary" />
          
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Meet Your Culinary Copilot
          </h1>
          
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Discover recipes, explore cooking techniques, and get personalized culinary assistance powered by AI
          </p>
        </div>

        <div className="w-full max-w-2xl">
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
                  className="h-auto p-4 justify-start text-left hover:bg-accent"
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
  )
}
