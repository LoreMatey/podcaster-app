import type { PodcastApi } from '../types';

const APPLE_TOP_PODCASTS_URL =
  'https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json';

export const fetchPodcasts = async () => {
  try {
    const response = await fetch(APPLE_TOP_PODCASTS_URL);
    const data = await response.json();
    const podcastsArray = data.feed.entry;
    return podcastsArray.map((podcast: PodcastApi) => ({
      id: podcast.id.attributes['im:id'],
      title: podcast.title.label,
      author: podcast['im:artist'].label,
      image: podcast['im:image'][2].label,
    }));
  } catch (error) {
    console.error('Error fetching podcasts:', error);
  }
};
