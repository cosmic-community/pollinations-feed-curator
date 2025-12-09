import { NextResponse } from 'next/server';
import { cosmic } from '@/lib/cosmic';
import { FeedItem } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const item: FeedItem = body.item;
    const filterTags: string[] = body.tags || [];

    if (!item || !item.imageURL) {
      return NextResponse.json({ error: 'Invalid item data' }, { status: 400 });
    }

    // 1. Prepare Tags (Simplified auto-tagging)
    // We'll attach the filter model as a tag if it exists
    const tagIds: string[] = [];
    
    // Attempt to find or create tags based on filter/model
    // Note: In a high-volume app, we might cache these tag IDs
    if (item.model) {
      try {
        // Simple slugification
        const modelSlug = item.model.toLowerCase().replace(/[^a-z0-9]/g, '-');
        
        // Check if tag exists (best effort)
        let tag;
        try {
          const { object } = await cosmic.objects.findOne({
            type: 'tags',
            slug: modelSlug
          });
          tag = object;
        } catch (e) {
          // Tag doesn't exist, create it
          const { object } = await cosmic.objects.insertOne({
            type: 'tags',
            title: item.model,
            slug: modelSlug,
            metadata: {
              name: item.model,
              color: '#3b82f6', // Default blue
              usage_count: 1
            }
          });
          tag = object;
        }
        
        if (tag) {
            tagIds.push(tag.id);
        }
      } catch (err) {
        console.warn('Failed to process tag for model:', err);
        // Continue saving image even if tagging fails
      }
    }

    // 2. Create the Image Object
    const { object: newImage } = await cosmic.objects.insertOne({
      title: item.prompt.substring(0, 50) + (item.prompt.length > 50 ? '...' : ''),
      type: 'images',
      metadata: {
        image_url: item.imageURL,
        // For thumbnail, we reuse the URL or leave empty as it requires file upload
        // We will leave it empty to keep this endpoint fast
        prompt: item.prompt,
        tags: tagIds,
        model: item.model,
        width: item.width,
        height: item.height,
        nsfw: item.nsfw,
        seed: item.seed,
        status: 'Active',
      }
    });

    return NextResponse.json({ success: true, id: newImage.id });
  } catch (error) {
    console.error('Error saving image:', error);
    return NextResponse.json(
      { error: 'Failed to save image to Cosmic' }, 
      { status: 500 }
    );
  }
}