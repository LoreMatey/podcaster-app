import type { PodcastApi } from '../types';
import CacheStorage from '../storage/cache.storage';

const APPLE_TOP_PODCASTS_URL =
  'https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json';
const PODCASTS_CACHE_KEY = 'podcasts';

export const fetchPodcasts = async () => {
  const cachedPodcasts = CacheStorage.getEntry(PODCASTS_CACHE_KEY);
  if (cachedPodcasts) {
    console.log('Returning cached podcasts');
    return cachedPodcasts;
  }
  try {
    const response = await fetch(APPLE_TOP_PODCASTS_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const podcastsArray = data.feed.entry;
    const mappedPodcasts = podcastsArray.map((podcast: PodcastApi) => ({
      id: podcast.id.attributes['im:id'],
      title: podcast['im:name'].label,
      author: podcast['im:artist'].label,
      image: podcast['im:image'][2].label,
    }));
    if (mappedPodcasts.length > 0) {
      CacheStorage.setEntry(PODCASTS_CACHE_KEY, mappedPodcasts);
    }
    return mappedPodcasts;
  } catch (error) {
    console.error('Error fetching podcasts:', error);
    return [];
  }
};
