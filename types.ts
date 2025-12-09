// Shared type definitions

export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicTag extends CosmicObject {
  type: 'tags';
  metadata: {
    name: string;
    description?: string;
    color?: string;
    usage_count?: number;
  };
}

export type ImageStatus = 'Active' | 'Featured' | 'Archived';

export interface CosmicImage extends CosmicObject {
  type: 'images';
  metadata: {
    image_url: string;
    thumbnail?: {
      url: string;
      imgix_url: string;
    };
    prompt?: string;
    tags?: CosmicTag[];
    model?: string;
    width?: number;
    height?: number;
    nsfw?: boolean;
    seed?: number;
    status: ImageStatus;
  };
}

// Pollinations Feed Item Type
export interface FeedItem {
  imageURL: string;
  prompt: string;
  model: string;
  width: number;
  height: number;
  seed: number;
  nsfw: boolean;
  isMature: boolean;
  isChild?: boolean;
  status: string; // 'end_generating' is what we want
  logo?: boolean; // Sometimes present
}

// Filter State Type
export interface FeedFilters {
  model: string; // '' for all
  excludeNsfw: boolean;
  excludeMature: boolean;
  minWidth: number;
  minHeight: number;
  promptContains: string;
  excludePrivate: boolean; // Note: Feed items don't strictly have a 'private' flag in the sample, but we'll support if present
}

// Initial Filter State
export const DEFAULT_FILTERS: FeedFilters = {
  model: '',
  excludeNsfw: true,
  excludeMature: true,
  minWidth: 0,
  minHeight: 0,
  promptContains: '',
  excludePrivate: false,
};