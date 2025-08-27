'use client'

import Image from 'next/image'

import { cn } from '@/lib/utils'

import { Waves } from '@/components/ui/waves'

interface ChatContainerProps {
  children: React.ReactNode
  hasMessages: boolean
}

export function ChatContainer({ children, hasMessages }: ChatContainerProps) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Waves Background */}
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
      
      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-4">
        <div className="w-full max-w-3xl mx-auto">
          {/* Outer container that maintains position */}
          <div className="relative">
            {/* Background container with smooth height transition */}
            <div className={cn(
              "backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl overflow-hidden",
              "transition-all duration-[2500ms] ease-out",
              hasMessages 
                ? "h-[calc(100vh-200px)] max-h-[700px]" 
                : "h-auto"
            )}>
              {/* Empty state content with fade out */}
              <div className={cn(
                "transition-opacity duration-[2000ms] ease-out absolute inset-0",
                hasMessages ? "opacity-0 pointer-events-none" : "opacity-100"
              )}>
                {!hasMessages && children}
              </div>
              
              {/* Chat content with fade in */}
              <div className={cn(
                "transition-opacity duration-[2000ms] ease-out delay-1000 absolute inset-0",
                hasMessages ? "opacity-100" : "opacity-0 pointer-events-none"
              )}>
                {hasMessages && (
                  <div className="p-4 md:p-6 h-full overflow-y-auto">
                    {children}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}