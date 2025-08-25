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
      <div className="relative z-10 flex h-full flex-col items-center justify-center">
        <div className={cn(
          "w-full transition-all duration-500 ease-in-out",
          hasMessages ? "flex-1 overflow-y-auto px-4 pt-20 pb-24" : "max-w-3xl px-4 mb-20"
        )}>
          <div className={cn(
            "mx-auto transition-all duration-500 ease-in-out",
            hasMessages ? "max-w-3xl" : "w-full"
          )}>
            {hasMessages ? (
              <div className="backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl p-4 md:p-6 transition-all duration-500 ease-in-out">
                {children}
              </div>
            ) : (
              <div className="transition-all duration-500 ease-in-out">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}