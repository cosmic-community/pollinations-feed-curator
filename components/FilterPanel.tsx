'use client'

import { FeedFilters } from "@/types"
import { Input } from "./ui/input"
import { Switch } from "./ui/switch"
import { ChangeEvent } from "react"
import { SlidersHorizontal } from "lucide-react"

interface FilterPanelProps {
  filters: FeedFilters
  onFilterChange: (newFilters: FeedFilters) => void
}

export default function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  
  const handleChange = (key: keyof FeedFilters, value: any) => {
    onFilterChange({
      ...filters,
      [key]: value
    })
  }

  return (
    <div className="w-full bg-slate-900 border-b border-slate-800 p-4 sticky top-16 z-30 shadow-md">
      <div className="container mx-auto">
        <div className="flex flex-col gap-4">
          
          <div className="flex items-center gap-2 mb-2">
            <SlidersHorizontal className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">Stream Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Prompt Search */}
            <div className="col-span-1 md:col-span-2">
              <label className="block text-xs text-slate-400 mb-1">Prompt Contains</label>
              <Input 
                placeholder="Search prompt keywords (e.g., cyberpunk, cat)..." 
                value={filters.promptContains}
                onChange={(e) => handleChange('promptContains', e.target.value)}
              />
            </div>

            {/* Model Selection */}
            <div>
              <label className="block text-xs text-slate-400 mb-1">Model</label>
              <select 
                className="flex h-10 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={filters.model}
                onChange={(e) => handleChange('model', e.target.value)}
              >
                <option value="">All Models</option>
                <option value="flux">Flux</option>
                <option value="turbo">Turbo</option>
                <option value="stable-diffusion">Stable Diffusion</option>
              </select>
            </div>

            {/* Safety Toggles */}
            <div className="flex flex-col justify-center gap-2">
              <Switch 
                checked={filters.excludeNsfw}
                label="Exclude NSFW"
                onChange={(e) => handleChange('excludeNsfw', e.target.checked)}
              />
              <Switch 
                checked={filters.excludeMature}
                label="Exclude Mature"
                onChange={(e) => handleChange('excludeMature', e.target.checked)}
              />
            </div>
            
            {/* Dimensions */}
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-xs text-slate-400 mb-1">Min Width</label>
                <Input 
                  type="number" 
                  min="0"
                  step="64"
                  placeholder="0"
                  value={filters.minWidth || ''}
                  onChange={(e) => handleChange('minWidth', parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-slate-400 mb-1">Min Height</label>
                <Input 
                  type="number" 
                  min="0"
                  step="64"
                  placeholder="0"
                  value={filters.minHeight || ''}
                  onChange={(e) => handleChange('minHeight', parseInt(e.target.value) || 0)}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}