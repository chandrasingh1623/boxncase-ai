import { ReactNode } from 'react'
import Link from 'next/link'

import { Home } from 'lucide-react'

export default function BusinessLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-[#3264B7] hover:text-[#4CAF50] transition-colors"
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Back to BoxNCase AI</span>
          </Link>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#3264B7] to-[#4CAF50] rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">B</span>
            </div>
            <span className="text-sm font-medium text-gray-700">Business Portal</span>
          </div>
        </div>
      </header>
      
      <main className="pt-16">
        {children}
      </main>
    </div>
  )
}