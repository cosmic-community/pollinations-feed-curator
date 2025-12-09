import { passesFilter } from './filter';
import { FeedItem, DEFAULT_FILTERS } from '@/types';

// Fixtures
const validItem: FeedItem = {
  imageURL: 'https://example.com/image.jpg',
  prompt: 'A beautiful sunset',
  model: 'flux',
  width: 1024,
  height: 768,
  seed: 12345,
  nsfw: false,
  isMature: false,
  status: 'end_generating'
};

const nsfwItem: FeedItem = {
  ...validItem,
  nsfw: true
};

const matureItem: FeedItem = {
  ...validItem,
  isMature: true
};

const smallItem: FeedItem = {
  ...validItem,
  width: 100,
  height: 100
};

const wrongModelItem: FeedItem = {
  ...validItem,
  model: 'turbo'
};

const generatingItem: FeedItem = {
  ...validItem,
  status: 'generating'
};

describe('Feed Filter Logic', () => {
  test('allows valid item with default filters', () => {
    expect(passesFilter(validItem, DEFAULT_FILTERS)).toBe(true);
  });

  test('blocks NSFW when excluded', () => {
    const filters = { ...DEFAULT_FILTERS, excludeNsfw: true };
    expect(passesFilter(nsfwItem, filters)).toBe(false);
  });

  test('allows NSFW when not excluded', () => {
    const filters = { ...DEFAULT_FILTERS, excludeNsfw: false };
    expect(passesFilter(nsfwItem, filters)).toBe(true);
  });

  test('blocks Mature when excluded', () => {
    const filters = { ...DEFAULT_FILTERS, excludeMature: true };
    expect(passesFilter(matureItem, filters)).toBe(false);
  });

  test('filters by minimum dimensions', () => {
    const filters = { ...DEFAULT_FILTERS, minWidth: 500 };
    expect(passesFilter(smallItem, filters)).toBe(false);
    expect(passesFilter(validItem, filters)).toBe(true);
  });

  test('filters by prompt text (case insensitive)', () => {
    const filters = { ...DEFAULT_FILTERS, promptContains: 'Sunset' };
    expect(passesFilter(validItem, filters)).toBe(true);
    
    const mismatchFilters = { ...DEFAULT_FILTERS, promptContains: 'Moon' };
    expect(passesFilter(validItem, mismatchFilters)).toBe(false);
  });

  test('filters by exact model match', () => {
    const filters = { ...DEFAULT_FILTERS, model: 'flux' };
    expect(passesFilter(validItem, filters)).toBe(true);
    expect(passesFilter(wrongModelItem, filters)).toBe(false);
  });

  test('only accepts end_generating status', () => {
    expect(passesFilter(generatingItem, DEFAULT_FILTERS)).toBe(false);
  });
});