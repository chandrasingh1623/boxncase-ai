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
              "backdrop-blur-sm bg-background/80 rounded-2xl border border-border/50 shadow-2xl relative overflow-hidden",
              hasMessages && "container-grow"
            )}
            style={{
              height: hasMessages ? undefined : '450px',
              maxHeight: 'calc(100vh - 200px)'
            }}
          >
            {/* Powered by BNC - inside container */}
            {!hasMessages && (
              <div className="absolute top-4 right-4 flex items-center gap-1 text-xs text-muted-foreground z-10">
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
            <div className={cn(
              "h-full flex items-center justify-center",
              hasMessages && "content-fade-out"
            )}>
              {!hasMessages && children}
            </div>
            
            {/* Chat content that appears after animation */}
            {hasMessages && (
              <div className="absolute inset-0 animate-in fade-in-0 duration-[1500ms] delay-1000">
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