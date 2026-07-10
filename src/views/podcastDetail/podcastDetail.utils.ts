import type { PodcastDetailApiResponse } from '../../types';
import type { PodcastDetailCardData } from './PodcastDetail.types';

const DEFAULT_IMAGE =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyUBE_MjRT_w1SE-x1WsXfuzsmTW5kr_7om9TJTkv9ww&s=10';

export const mapPodcastDetail = (
  podcastDetailResponse: PodcastDetailApiResponse
): PodcastDetailCardData | null => {
  const podcastInfo = podcastDetailResponse.results[0];

  if (!podcastInfo) {
    return null;
  }

  return {
    image:
      podcastInfo.artworkUrl600 || podcastInfo.artworkUrl100 || DEFAULT_IMAGE,
    title: podcastInfo.collectionName || 'Podcast',
    author: podcastInfo.artistName || 'Unknown Author',
    description: podcastInfo.description || 'No description available.',
  };
};
