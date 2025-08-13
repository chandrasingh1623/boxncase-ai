'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Waves } from '@/components/ui/waves'

export function LandingPage() {
  const router = useRouter()

  const handleGetStarted = () => {
    router.push('/chat')
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      <Waves 
        lineColor="hsl(var(--foreground) / 0.1)"
        waveSpeedX={0.01}
        waveSpeedY={0.005}
        waveAmpX={40}
        waveAmpY={20}
        xGap={12}
        yGap={40}
      />
      
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Meet Your Culinary Copilot
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Discover recipes, explore cooking techniques, and get personalized culinary assistance powered by AI
          </p>
          
          <Button 
            size="lg" 
            onClick={handleGetStarted}
            className="px-8 py-6 text-lg font-semibold"
          >
            Get Started
          </Button>
        </div>
      </div>
    </div>
  )
}