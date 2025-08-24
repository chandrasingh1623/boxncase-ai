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
      <div className={cn(
        "relative z-10 flex h-full flex-col",
        hasMessages ? "justify-start pt-20" : "items-center justify-center"
      )}>
        {hasMessages && (
          <div className="flex-1 overflow-y-auto px-4">
            <div className="mx-auto max-w-3xl">
              <div className="backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl p-4 md:p-6 mb-24">
                {children}
              </div>
            </div>
          </div>
        )}
        {!hasMessages && children}
      </div>
    </div>
  )
}