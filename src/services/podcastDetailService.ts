import CacheService from '../utils/cacheService';
import { mapPodcastDetail } from '../views/podcastDetail/podcastDetail.utils';
import type { PodcastDetailsViewData } from '../views/podcastDetail/PodcastDetail.types';

const fetchDescriptionFromFeed = async (feedUrl: string): Promise<string> => {
  try {
    // Se utiliza corsproxy.io debido a problemas de timeout (408) constantes con api.allorigins.win
    const proxyResponse = await fetch(
      `https://corsproxy.io/?${encodeURIComponent(feedUrl)}`
    );
    if (!proxyResponse.ok) return 'No description available.';

    const xmlText = await proxyResponse.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

    console.log('XML del feed RSS parseado:', xmlDoc);

    if (xmlDoc.querySelector('parsererror')) {
      console.error('Error parseando el XML del feed RSS');
      return 'No description available.';
    }

    const channelNode =
      xmlDoc.querySelector('rss > channel') || xmlDoc.querySelector('channel');

    if (!channelNode) return 'No description available.';

    const summaryNode =
      channelNode.querySelector('summary') ||
      channelNode.querySelector('itunes\\:summary');
    const descriptionNode = channelNode.querySelector('description');
    const subtitleNode =
      channelNode.querySelector('subtitle') ||
      channelNode.querySelector('itunes\\:subtitle');

    const cleanDescription =
      summaryNode?.textContent?.trim() ||
      descriptionNode?.textContent?.trim() ||
      subtitleNode?.textContent?.trim() ||
      'No description available.';

    return cleanDescription;
  } catch (error) {
    console.error('Error fetching podcast description:', error);
    return 'No description available.';
  }
};

export const fetchPodcastDetail = async (
  podcastId: string
): Promise<PodcastDetailsViewData | null> => {
  const PODCAST_DETAIL_URL = `https://itunes.apple.com/lookup?id=${podcastId}&media=podcast&entity=podcastEpisode&limit=20`;
  const PODCAST_DETAIL_CACHE_KEY = `podcastDetail_${podcastId}`;

  const cachedDetail = CacheService.getEntry<PodcastDetailsViewData>(
    PODCAST_DETAIL_CACHE_KEY
  );
  if (cachedDetail) return cachedDetail;

  try {
    const response = await fetch(PODCAST_DETAIL_URL);
    if (!response.ok) {
      throw new Error(`iTunes API respondió con estatus: ${response.status}`);
    }

    const data = await response.json();
    if (!data?.results?.length) {
      console.error('Podcast details not found');
      return null;
    }

    const descriptionUrl = data.results[0].feedUrl;

    const descriptionPromise = descriptionUrl
      ? fetchDescriptionFromFeed(descriptionUrl)
      : Promise.resolve('No description available.');

    const mappedDetail = mapPodcastDetail(data);
    if (!mappedDetail) return null;

    const cleanDescription = await descriptionPromise;
    mappedDetail.description = cleanDescription;

    CacheService.setEntry(PODCAST_DETAIL_CACHE_KEY, mappedDetail);
    return mappedDetail;
  } catch (error) {
    console.error('Error fetching podcast detail:', error);
    return null;
  }
};
