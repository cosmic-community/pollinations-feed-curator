import { FeedItem, FeedFilters } from '@/types';

/**
 * Predicate function to determine if a feed item passes the selected filters.
 * Returns true if the item should be displayed, false otherwise.
 */
export function passesFilter(item: FeedItem, filters: FeedFilters): boolean {
  // 1. Basic Validation (Safety check for malformed items)
  if (!item || !item.imageURL || !item.status) {
    return false;
  }

  // 2. Status check - only accept completed generations
  if (item.status !== 'end_generating') {
    return false;
  }

  // 3. Model Filter (Exact match if filter is set)
  if (filters.model && item.model !== filters.model) {
    return false;
  }

  // 4. Safety Filters
  if (filters.excludeNsfw && item.nsfw) {
    return false;
  }
  
  if (filters.excludeMature && item.isMature) {
    return false;
  }

  // 5. Dimensions Filter
  if (filters.minWidth > 0 && item.width < filters.minWidth) {
    return false;
  }
  
  if (filters.minHeight > 0 && item.height < filters.minHeight) {
    return false;
  }

  // 6. Prompt Filter (Case-insensitive substring)
  if (filters.promptContains) {
    const promptText = item.prompt || '';
    if (!promptText.toLowerCase().includes(filters.promptContains.toLowerCase())) {
      return false;
    }
  }

  // 7. Private Filter (checking for a 'private' property if it exists, explicitly guarding)
  // The sample JSON showed "private": false, so we check that.
  if (filters.excludePrivate && (item as any).private === true) {
    return false;
  }

  return true;
}

export function isValidJson(str: string): boolean {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
}