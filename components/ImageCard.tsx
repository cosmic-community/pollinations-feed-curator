'use client'

import { FeedItem } from "@/types"
import { Button } from "./ui/button"
import { Save, ExternalLink, AlertCircle, Check } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface ImageCardProps {
  item: FeedItem
}

export default function ImageCard({ item }: ImageCardProps) {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState(false)

  const handleSave = async () => {
    if (saving || saved) return;
    
    setSaving(true);
    setError(false);

    try {
      const response = await fetch('/api/save-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item })
      });

      if (!response.ok) throw new Error('Failed to save');
      
      setSaved(true);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="group relative bg-slate-900 border border-slate-800 rounded-lg overflow-hidden hover:border-slate-600 transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-slate-950">
        <img 
          src={item.imageURL} 
          alt={item.prompt}
          loading="lazy"
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-4">
           <Button 
            size="sm" 
            variant={saved ? "default" : "outline"}
            className={cn("gap-2", saved ? "bg-green-600 hover:bg-green-700 text-white border-none" : "bg-black/50 text-white border-white/20 hover:bg-white hover:text-black")}
            onClick={handleSave}
            disabled={saving || saved}
          >
            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saved ? "Saved" : saving ? "Saving..." : "Save to Cosmic"}
          </Button>
          
          <a 
            href={item.imageURL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-white/20 bg-black/50 text-white hover:bg-white hover:text-black transition-colors"
            title="Open original"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-2 flex-grow">
        <p className="text-sm text-slate-300 line-clamp-3 font-medium leading-snug" title={item.prompt}>
          {item.prompt}
        </p>
        
        <div className="mt-auto pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-800">
          <div className="flex gap-2">
            <span className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 font-mono">
              {item.width}x{item.height}
            </span>
            <span className="bg-blue-900/30 text-blue-400 px-1.5 py-0.5 rounded uppercase tracking-wider font-semibold">
              {item.model}
            </span>
          </div>
          {item.nsfw && (
            <span className="text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> NSFW
            </span>
          )}
        </div>
      </div>
      
      {error && (
        <div className="absolute top-2 right-2 bg-red-900/90 text-red-200 text-xs px-2 py-1 rounded animate-in fade-in slide-in-from-top-2">
          Save failed
        </div>
      )}
    </div>
  )
}