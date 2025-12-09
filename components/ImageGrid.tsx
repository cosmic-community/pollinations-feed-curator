'use client'

import { FeedItem } from "@/types"
import ImageCard from "./ImageCard"
import { Loader2 } from "lucide-react"

interface ImageGridProps {
  items: FeedItem[]
  isConnected: boolean
}

export default function ImageGrid({ items, isConnected }: ImageGridProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-slate-500">
        {isConnected ? (
          <>
            <Loader2 className="w-10 h-10 animate-spin mb-4 text-blue-500" />
            <p className="text-lg">Waiting for images...</p>
            <p className="text-sm opacity-60 mt-1">Adjust filters if necessary</p>
          </>
        ) : (
          <p>Connecting to feed...</p>
        )}
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {items.map((item, index) => (
          // Use index + seed as key because stream doesn't guarantee unique IDs
          <div key={`${item.seed}-${index}`} className="animate-in fade-in zoom-in-95 duration-500">
            <ImageCard item={item} />
          </div>
        ))}
      </div>
    </div>
  )
}