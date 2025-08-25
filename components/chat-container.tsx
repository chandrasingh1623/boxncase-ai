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
      <div className="relative z-10 h-full flex flex-col">
        {/* Content area that transitions smoothly */}
        <div className={cn(
          "transition-all duration-700 ease-out flex flex-col",
          hasMessages ? "flex-1" : "h-full items-center justify-center"
        )}>
          <div className={cn(
            "w-full px-4 transition-all duration-700 ease-out",
            hasMessages ? "pt-20 pb-32 overflow-y-auto flex-1" : "max-w-3xl"
          )}>
            <div className={cn(
              "mx-auto transition-all duration-700 ease-out transform",
              hasMessages ? "max-w-3xl" : "w-full scale-100"
            )}>
              {hasMessages ? (
                <div className="backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl p-4 md:p-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
                  {children}
                </div>
              ) : (
                <div className="animate-in fade-in-0 zoom-in-95 duration-500">
                  {children}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}