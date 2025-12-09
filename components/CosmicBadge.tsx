'use client'

import { useState, useEffect } from 'react'

// Mandatory badge component as per requirements
export default function CosmicBadge() {
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    // Show badge after a short delay
    const timer = setTimeout(() => setIsVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])
  
  if (!isVisible) return null
  
  return (
    <a
      href="https://www.cosmicjs.com?utm_source=pollinations-feed-curator&utm_medium=referral&utm_campaign=app_badge"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 flex items-center gap-2 text-white text-sm font-medium no-underline transition-colors duration-200 z-50 bg-slate-900 border border-slate-800 rounded-lg shadow-lg px-4 py-3 hover:bg-slate-800"
    >
      <img 
        src="https://cdn.cosmicjs.com/b67de7d0-c810-11ed-b01d-23d7b265c299-logo508x500.svg" 
        alt="Cosmic Logo" 
        className="w-5 h-5"
      />
      Built with Cosmic
    </a>
  )
}