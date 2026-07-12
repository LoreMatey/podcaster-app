import type { PodcastDetailApiResponse } from '../../types';

const DEFAULT_IMAGE =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyUBE_MjRT_w1SE-x1WsXfuzsmTW5kr_7om9TJTkv9ww&s=10';

export const mapPodcastDetail = (
  podcastDetailResponse: PodcastDetailApiResponse
) => {
  const podcastInfo = podcastDetailResponse.results[0];
  const episodes = podcastDetailResponse.results.slice(1);

  if (!podcastInfo) {
    return null;
  }

  return {
    image:
      podcastInfo.artworkUrl600 || podcastInfo.artworkUrl100 || DEFAULT_IMAGE,
    title: podcastInfo.collectionName || 'Podcast',
    author: podcastInfo.artistName || 'Unknown Author',
    description: podcastInfo.description || 'No description available.',
    trackCount: podcastInfo.trackCount || 0,
    episodes: episodes.map((episode) => ({
      trackId: episode.trackId || 0,
      trackName: episode.trackName || 'Unknown Episode',
      releaseDate: episode.releaseDate || 'Unknown Date',
      trackTimeMillis: episode.trackTimeMillis || 0,
      shortDescription: episode.shortDescription || 'No description available.',
      previewUrl: episode.previewUrl || '',
    })),
  };
};
