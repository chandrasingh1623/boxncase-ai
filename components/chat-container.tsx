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
          <div className={cn(
            "backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl transition-all duration-[1500ms] ease-in-out relative overflow-hidden",
            hasMessages 
              ? "min-h-[600px] max-h-[calc(100vh-200px)]" 
              : "h-auto"
          )}>
            {/* Content wrapper with fade transition */}
            <div className={cn(
              "transition-all duration-[1500ms] ease-in-out",
              hasMessages ? "opacity-0 scale-95" : "opacity-100 scale-100"
            )}>
              {!hasMessages && children}
            </div>
            
            {/* Chat content that fades in */}
            {hasMessages && (
              <div className="animate-in fade-in-0 duration-[1500ms] delay-500 p-4 md:p-6 h-full overflow-y-auto">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}