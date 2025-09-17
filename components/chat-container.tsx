'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

import { ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'

import { Waves } from '@/components/ui/waves'

interface ChatContainerProps {
  children: React.ReactNode
  hasMessages: boolean
  isResetting?: boolean
  showBusinessView?: boolean
  onBusinessViewToggle?: () => void
}

export function ChatContainer({ children, hasMessages, isResetting = false, showBusinessView, onBusinessViewToggle }: ChatContainerProps) {
  const [previousHasMessages, setPreviousHasMessages] = useState(hasMessages)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showMessages, setShowMessages] = useState(hasMessages)
  const [showEmptyState, setShowEmptyState] = useState(!hasMessages)
  const [isFadingOut, setIsFadingOut] = useState(false)

  useEffect(() => {
    if (isResetting) {
      // When resetting starts, begin transition
      setIsTransitioning(true)
      setShowMessages(true)
      setShowEmptyState(false)
      
      // Hide messages after fade completes
      setTimeout(() => {
        setShowMessages(false)
      }, 1000)
      
      // Show empty state near end of shrink animation
      setTimeout(() => {
        setShowEmptyState(true)
      }, 1900)
      
      // End transition after full animation (2s shrink + 0.6s fade)
      setTimeout(() => {
        setIsTransitioning(false)
      }, 2600)
    } else if (previousHasMessages && !hasMessages && !isResetting) {
      // Normal transition when messages are cleared (not from reset button)
      setIsTransitioning(true)
      setShowMessages(true)
      setShowEmptyState(false)
      
      setTimeout(() => {
        setShowMessages(false)
      }, 1000)
      
      setTimeout(() => {
        setShowEmptyState(true)
      }, 1900)
      
      setTimeout(() => {
        setIsTransitioning(false)
      }, 2600)
    } else if (!previousHasMessages && hasMessages) {
      // Fade out empty state when messages appear
      setIsFadingOut(true)
      
      // Hide empty state after fade out
      setTimeout(() => {
        setShowEmptyState(false)
        setIsFadingOut(false)
        setShowMessages(true)
      }, 400)
    } else if (!previousHasMessages && !hasMessages && !isResetting) {
      // Initial state - show empty state
      setShowEmptyState(true)
    }
    setPreviousHasMessages(hasMessages)
  }, [hasMessages, previousHasMessages, isResetting])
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
        className="absolute inset-0 pointer-events-none sm:pointer-events-auto"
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
      <div className="relative z-10 h-full flex items-start sm:items-center justify-center px-4 py-20 sm:py-0 overflow-hidden">
        <div className="w-full max-w-3xl mx-auto h-full sm:h-auto my-auto sm:my-0 flex flex-col">
          {/* Background container with animation */}
          <div 
            className={cn(
              "backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl relative",
              "flex flex-col h-full sm:h-auto overflow-hidden",
              hasMessages && !isTransitioning && "min-h-[500px] sm:min-h-0 container-grow",
              isTransitioning && "container-shrink",
              !hasMessages && !isTransitioning && "h-[450px] sm:h-[500px]"
            )}
          >
            {/* Reseller/Retailer button - inside container, only show when empty state is showing */}
            {onBusinessViewToggle && showEmptyState && (
              <div className={cn(
                "absolute top-2 sm:top-4 left-4 z-10",
                isTransitioning && "empty-state-fade-in",
                isFadingOut && "empty-state-fade-out"
              )}>
                <button 
                  onClick={onBusinessViewToggle}
                  className="text-xs sm:text-sm font-medium text-[#3264B7] hover:text-[#4CAF50] transition-colors duration-300 flex items-center gap-1"
                >
                  {showBusinessView && <ChevronRight className="w-3 sm:w-4 h-3 sm:h-4 rotate-180" />}
                  {showBusinessView ? 'Back' : 'Are you a Reseller/Retailer?'}
                </button>
              </div>
            )}

            {/* Powered by BNC - inside container */}
            {showEmptyState && (
              <div className={cn(
                "absolute top-2 sm:top-4 right-4 flex items-center gap-1 text-xs text-muted-foreground z-10",
                isTransitioning && "empty-state-fade-in",
                isFadingOut && "empty-state-fade-out"
              )}>
                <span className="text-[10px] sm:text-xs">Powered by</span>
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
              <div 
                className={cn(
                  "h-full w-full flex items-center justify-center relative",
                  isTransitioning && "empty-state-fade-in",
                  isFadingOut && "empty-state-fade-out"
                )}
              >
                {children}
              </div>
            )}
            
            {/* Chat content */}
            {showMessages && (
              <div className={cn(
                "flex-1 min-h-0 sm:absolute sm:inset-0",
                hasMessages && !isTransitioning && "animate-in fade-in-0 duration-[1500ms] delay-1000",
                isTransitioning && "animate-out fade-out-0 slide-out-to-top-4 duration-1000"
              )}>
                <div className="p-4 md:p-6 h-full overflow-y-auto sm:overflow-y-auto">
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