'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

import { cn } from '@/lib/utils'

import { Waves } from '@/components/ui/waves'

interface ChatContainerProps {
  children: React.ReactNode
  hasMessages: boolean
}

export function ChatContainer({ children, hasMessages }: ChatContainerProps) {
  const [previousHasMessages, setPreviousHasMessages] = useState(hasMessages)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showMessages, setShowMessages] = useState(hasMessages)
  const [showEmptyState, setShowEmptyState] = useState(!hasMessages)

  useEffect(() => {
    if (previousHasMessages && !hasMessages) {
      // Transitioning from messages to no messages
      setIsTransitioning(true)
      // Keep showing messages during fade out
      setShowMessages(true)
      // Hide empty state initially during transition
      setShowEmptyState(false)
      
      // Hide messages after fade completes
      setTimeout(() => {
        setShowMessages(false)
      }, 1000)
      
      // Show empty state after shrink animation is mostly complete
      setTimeout(() => {
        setShowEmptyState(true)
      }, 1500)
      
      // End transition after full animation
      setTimeout(() => {
        setIsTransitioning(false)
      }, 2000)
    } else if (!previousHasMessages && hasMessages) {
      // Show messages immediately when they appear
      setShowMessages(true)
      setShowEmptyState(false)
    } else if (!previousHasMessages && !hasMessages) {
      // Initial state - show empty state
      setShowEmptyState(true)
    }
    setPreviousHasMessages(hasMessages)
  }, [hasMessages, previousHasMessages])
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
          width={160} 
          height={53}
          className="object-contain"
        />
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-4">
        <div className="w-full max-w-3xl mx-auto">
          {/* Background container with animation */}
          <div 
            className={cn(
              "backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl relative",
              hasMessages && !isTransitioning && "container-grow",
              isTransitioning && "container-shrink"
            )}
            style={{
              height: hasMessages && !isTransitioning ? undefined : '500px',
              maxHeight: 'calc(100vh - 200px)',
              overflow: 'hidden'
            }}
          >
            {/* Powered by BNC - inside container */}
            {(!hasMessages || isTransitioning) && (
              <div className={cn(
                "absolute top-4 right-4 flex items-center gap-1 text-xs text-muted-foreground z-10",
                isTransitioning && "animate-in fade-in-0 duration-1000 delay-1000"
              )}>
                <span>Powered by</span>
                <Image 
                  src="/bnctriangle.png" 
                  alt="BNC" 
                  width={20} 
                  height={20}
                  className="object-contain"
                />
              </div>
            )}
            
            {/* Empty state content */}
            {showEmptyState && (
              <div className={cn(
                "h-full flex items-center justify-center",
                isTransitioning && "content-fade-in"
              )}>
                {children}
              </div>
            )}
            
            {/* Chat content */}
            {showMessages && (
              <div className={cn(
                "absolute inset-0",
                hasMessages && !isTransitioning && "animate-in fade-in-0 duration-[1500ms] delay-1000",
                isTransitioning && "animate-out fade-out-0 slide-out-to-top-4 duration-1000"
              )}>
                <div className="p-4 md:p-6 h-full overflow-y-auto">
                  {children}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}