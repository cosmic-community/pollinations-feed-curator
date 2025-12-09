'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { FeedItem, FeedFilters, DEFAULT_FILTERS } from '@/types'
import { passesFilter, isValidJson } from '@/utils/filter'
import FilterPanel from './FilterPanel'
import ImageGrid from './ImageGrid'
import { debounce } from '@/lib/utils'
import { Wifi, WifiOff } from 'lucide-react'

const MAX_ITEMS = 200;
const FEED_URL = 'https://image.pollinations.ai/feed';

export default function Feed() {
  const [filters, setFilters] = useState<FeedFilters>(DEFAULT_FILTERS);
  const [items, setItems] = useState<FeedItem[]>([]);
  const [connected, setConnected] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);
  const retryTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Buffer ref to hold items between state updates for performance
  const incomingBuffer = useRef<FeedItem[]>([]);

  // Update filter state
  const handleFilterChange = (newFilters: FeedFilters) => {
    setFilters(newFilters);
    // Note: We don't clear items here to keep context, 
    // but the grid will re-filter based on the new criteria below.
  };

  // Connect to SSE
  const connect = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    const es = new EventSource(FEED_URL);
    eventSourceRef.current = es;

    es.onopen = () => {
      setConnected(true);
      console.log('Pollinations feed connected');
    };

    es.onmessage = (event) => {
      try {
        if (!event.data || !isValidJson(event.data)) return;
        
        const rawItem = JSON.parse(event.data);
        
        // Basic normalization
        const item: FeedItem = {
            imageURL: rawItem.imageURL,
            prompt: rawItem.prompt,
            model: rawItem.model,
            width: Number(rawItem.width),
            height: Number(rawItem.height),
            seed: Number(rawItem.seed),
            nsfw: Boolean(rawItem.nsfw),
            isMature: Boolean(rawItem.isMature || rawItem.maturity?.isMature),
            status: rawItem.status
        };

        // We only care about completed items
        if (item.status !== 'end_generating') return;
        
        // Add to buffer
        incomingBuffer.current.unshift(item);
        
      } catch (err) {
        // Silent fail for malformed events
      }
    };

    es.onerror = (err) => {
      console.warn('Feed connection lost, reconnecting...', err);
      setConnected(false);
      es.close();
      
      // Exponential backoff or simple retry
      retryTimeoutRef.current = setTimeout(() => {
        connect();
      }, 5000);
    };

  }, []);

  // Flush buffer to state periodically (every 500ms) to avoid too many re-renders
  useEffect(() => {
    const flushInterval = setInterval(() => {
      if (incomingBuffer.current.length > 0) {
        const newItems = [...incomingBuffer.current];
        incomingBuffer.current = []; // Clear buffer

        setItems(prevItems => {
          // Combine and slice to MAX_ITEMS
          const updated = [...newItems, ...prevItems].slice(0, MAX_ITEMS);
          return updated;
        });
      }
    }, 500);

    return () => clearInterval(flushInterval);
  }, []);

  // Initial connection
  useEffect(() => {
    connect();
    return () => {
      if (eventSourceRef.current) eventSourceRef.current.close();
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    };
  }, [connect]);

  // Derived state: Filter items for display
  // We filter the *stored* items based on *current* filters.
  // This satisfies "update rendered grid without reload".
  const visibleItems = items.filter(item => passesFilter(item, filters));

  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      {/* Header Info */}
      <div className="bg-slate-900 border-b border-slate-800 p-2 text-center text-xs text-slate-500 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          {connected ? (
            <span className="flex items-center gap-1 text-green-500">
              <Wifi className="w-3 h-3" /> Live
            </span>
          ) : (
            <span className="flex items-center gap-1 text-red-500">
              <WifiOff className="w-3 h-3" /> Connecting...
            </span>
          )}
          <span className="hidden sm:inline"> | Buffer: {items.length} | Visible: {visibleItems.length}</span>
        </div>
        <div>
          Pollinations.ai Feed
        </div>
      </div>

      <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
      
      <main className="flex-grow">
        <ImageGrid items={visibleItems} isConnected={connected} />
      </main>
    </div>
  );
}