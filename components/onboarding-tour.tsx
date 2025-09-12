'use client'

import { useEffect, useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft,ChevronRight, HelpCircle, X } from 'lucide-react'

import { cn } from '@/lib/utils'

import { Button } from '@/components/ui/button'

interface TourStep {
  id: string
  title: string
  description: string
  target?: string // CSS selector for element to highlight
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center'
  showSpotlight?: boolean
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to BoxNCase AI',
    description: 'Your intelligent culinary copilot for wholesale food sourcing. Let me show you around in 30 seconds.',
    position: 'center',
    showSpotlight: false
  },
  {
    id: 'reseller',
    title: 'For Resellers & Retailers',
    description: 'Are you a business owner? Click here for a personalized experience with bulk pricing, trending products, and tools designed for your business type.',
    target: '.absolute.top-4.left-4 button',
    position: 'right',
    showSpotlight: true
  },
  {
    id: 'prompts',
    title: 'Quick-Start Prompts',
    description: 'These rotate every 5 seconds with trending queries from other buyers. Click any to instantly search.',
    target: '.grid.gap-2.sm\\:grid-cols-2',
    position: 'bottom',
    showSpotlight: true
  },
  {
    id: 'input',
    title: 'Ask Anything About Food',
    description: 'Type your question here. Watch the interface grow as you type - it adapts to your needs.',
    target: 'textarea[name="input"]',
    position: 'top',
    showSpotlight: true
  },
  {
    id: 'reset',
    title: 'Start Fresh Anytime',
    description: 'Click here to reset and start a new search. Your history is always saved.',
    target: 'button:has(.lucide-message-circle-plus)',
    position: 'left',
    showSpotlight: true
  },
  {
    id: 'complete',
    title: "You're All Set!",
    description: "That's everything you need to know. Start searching for products and I'll help you find the best wholesale deals.",
    position: 'center',
    showSpotlight: false
  }
]

const STORAGE_KEY = 'boxncase-onboarding-complete'

export function OnboardingTour() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [targetBounds, setTargetBounds] = useState<DOMRect | null>(null)
  const [dontShowAgain, setDontShowAgain] = useState(false)

  // Check if tour should show on mount
  useEffect(() => {
    // Don't show tour on mobile devices
    const isMobile = window.innerWidth < 640 // sm breakpoint
    if (isMobile) return
    
    const hasCompletedTour = localStorage.getItem(STORAGE_KEY)
    if (!hasCompletedTour) {
      // Delay to ensure page is loaded
      setTimeout(() => setIsOpen(true), 1500)
    }
  }, [])

  // Update highlight target when step changes
  useEffect(() => {
    if (!isOpen) return

    const step = TOUR_STEPS[currentStep]
    if (step.target) {
      const element = document.querySelector(step.target)
      if (element) {
        const bounds = element.getBoundingClientRect()
        setTargetBounds(bounds)
      } else {
        setTargetBounds(null)
      }
    } else {
      setTargetBounds(null)
    }
  }, [currentStep, isOpen])

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    if (dontShowAgain) {
      localStorage.setItem(STORAGE_KEY, 'true')
    }
    setIsOpen(false)
    setCurrentStep(0)
  }

  const handleSkip = () => {
    setIsOpen(false)
    setCurrentStep(0)
  }

  const step = TOUR_STEPS[currentStep]
  
  // Respect prefers-reduced-motion
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Calculate safe position for tour content
  const getTourPosition = () => {
    if (!targetBounds || step.position === 'center') return {}
    
    const tourWidth = 448 // max-w-md
    const tourHeight = 300 // approximate height
    const padding = 20
    const viewportHeight = window.innerHeight
    const viewportWidth = window.innerWidth
    
    let position: any = {}
    
    if (step.position === 'top') {
      const topPosition = targetBounds.bottom + padding
      const bottomSpace = viewportHeight - topPosition - tourHeight
      
      if (bottomSpace < padding) {
        // Not enough space below, show above
        position.bottom = viewportHeight - targetBounds.top + padding
      } else {
        position.top = topPosition
      }
      
      // Center horizontally but keep on screen
      const leftPosition = targetBounds.left + (targetBounds.width / 2) - (tourWidth / 2)
      if (leftPosition < padding) {
        position.left = padding
      } else if (leftPosition + tourWidth > viewportWidth - padding) {
        position.right = padding
      } else {
        position.left = leftPosition
      }
    } else if (step.position === 'bottom') {
      position.bottom = viewportHeight - targetBounds.top + padding
      
      // Center horizontally but keep on screen
      const leftPosition = targetBounds.left + (targetBounds.width / 2) - (tourWidth / 2)
      if (leftPosition < padding) {
        position.left = padding
      } else if (leftPosition + tourWidth > viewportWidth - padding) {
        position.right = padding
      } else {
        position.left = leftPosition
      }
    } else if (step.position === 'left') {
      position.right = viewportWidth - targetBounds.left + padding
      // For the reset button, position it higher to avoid being at the bottom
      if (step.id === 'reset') {
        position.top = Math.max(padding, targetBounds.top - tourHeight - padding)
        if (position.top < padding) {
          // If not enough space above, position it to the side but higher up
          position.top = Math.max(padding, targetBounds.top - 100)
        }
      } else {
        position.top = Math.max(padding, targetBounds.top + (targetBounds.height / 2) - (tourHeight / 2))
      }
    } else if (step.position === 'right') {
      position.left = targetBounds.right + padding
      position.top = Math.max(padding, targetBounds.top + (targetBounds.height / 2) - (tourHeight / 2))
    }
    
    return position
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop blur - only apply where there's no spotlight */}
          {!step.showSpotlight && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm"
              onClick={handleSkip}
            />
          )}

          {/* Spotlight overlay with cutout - no blur */}
          {step.showSpotlight && targetBounds && (
            <svg
              className="fixed inset-0 z-[9999]"
              width="100%"
              height="100%"
              onClick={handleSkip}
            >
              <defs>
                <mask id="spotlight-mask">
                  <rect x="0" y="0" width="100%" height="100%" fill="white" />
                  <rect
                    x={targetBounds.left - 12}
                    y={targetBounds.top - 12}
                    width={targetBounds.width + 24}
                    height={targetBounds.height + 24}
                    rx="12"
                    fill="black"
                  />
                </mask>
              </defs>
              <motion.rect
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                x="0"
                y="0"
                width="100%"
                height="100%"
                fill="rgba(0, 0, 0, 0.7)"
                mask="url(#spotlight-mask)"
                onClick={handleSkip}
              />
            </svg>
          )}

          {/* Highlight box */}
          {step.showSpotlight && targetBounds && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="fixed z-[10000] pointer-events-none"
              style={{
                left: targetBounds.left - 8,
                top: targetBounds.top - 8,
                width: targetBounds.width + 16,
                height: targetBounds.height + 16,
              }}
            >
              <div className="absolute inset-0 rounded-lg border-2 border-[#3264b7] shadow-[0_0_0_4px_rgba(50,100,183,0.3)]">
                <motion.div 
                  className="absolute inset-0 rounded-lg bg-[#3264b7]/10"
                  animate={prefersReducedMotion ? {} : {
                    opacity: [0.1, 0.3, 0.1]
                  }}
                  transition={prefersReducedMotion ? {} : {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
              <div className="absolute -inset-1 rounded-lg">
                <motion.div
                  className="absolute inset-0 rounded-lg border-2 border-[#3264b7]"
                  animate={prefersReducedMotion ? {} : {
                    scale: [1, 1.05, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={prefersReducedMotion ? {} : {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
              </div>
            </motion.div>
          )}

          {/* Tour content */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-title"
            aria-describedby="tour-description"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "fixed z-[10001] bg-white rounded-xl shadow-2xl p-6",
              step.position === 'center' ? "inset-0 m-auto w-[90vw] max-w-md h-fit" : "w-[448px]"
            )}
            style={step.position !== 'center' ? getTourPosition() : {}}
          >
            {/* Progress dots */}
            <div className="flex justify-center gap-1 mb-4">
              {TOUR_STEPS.map((_, index) => (
                <div
                  key={index}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    index === currentStep ? "w-8 bg-[#3264b7]" : "w-2 bg-gray-300"
                  )}
                />
              ))}
            </div>

            {/* Content */}
            <div className="text-center mb-6">
              <h3 id="tour-title" className="text-xl font-semibold mb-2 text-gray-900">
                {step.title}
              </h3>
              <p id="tour-description" className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-4">
              {currentStep === 0 ? (
                <Button
                  variant="ghost"
                  onClick={handleSkip}
                  className="text-gray-500"
                >
                  Skip tour
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  onClick={handlePrev}
                  className="text-gray-500"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              )}

              {currentStep === TOUR_STEPS.length - 1 ? (
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={dontShowAgain}
                      onChange={(e) => setDontShowAgain(e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    Don&apos;t show again
                  </label>
                  <Button
                    onClick={handleComplete}
                    className="bg-[#3264b7] hover:bg-[#2854a7] text-white"
                  >
                    Get started
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={handleNext}
                  className="bg-[#3264b7] hover:bg-[#2854a7] text-white"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              )}
            </div>

            {/* Close button */}
            <button
              onClick={handleSkip}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// Help button to reopen tour
export function OnboardingHelpButton() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleOpenTour = () => {
    // Clear the localStorage to show tour again
    localStorage.removeItem(STORAGE_KEY)
    // Force page reload to trigger tour
    window.location.reload()
  }

  if (!mounted) return null

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleOpenTour}
      className="fixed bottom-6 right-6 z-50 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow hidden sm:flex"
      aria-label="Show help tour"
    >
      <HelpCircle className="w-5 h-5 text-[#3264b7]" />
    </Button>
  )
}