import CacheService from '../utils/cacheService';
import { mapPodcastDetail } from '../views/podcastDetail/podcastDetail.utils';
import type { PodcastDetailsViewData } from '../views/podcastDetail/PodcastDetail.types';

export const fetchPodcastDetail = async (
  podcastId: string
): Promise<PodcastDetailsViewData | null> => {
  const PODCAST_DETAIL_URL = `https://itunes.apple.com/lookup?id=${podcastId}&media=podcast&entity=podcastEpisode&limit=20`;

  // Se ha optado por usar corsproxy.io en lugar de api.allorigins.win ya que este último devolvía constantemente un 408 y no pintaba la descripción del podcast. No obstante, dejo comentado el código de api.allorigins.win por si en un futuro se quiere volver a usar:

  // const proxyResponse = await fetch(
  //   `https://api.allorigins.win/get?url=${encodeURIComponent(descriptionUrl)}`,
  //   { headers: { Accept: 'application/json' } }
  // );

  // y luego...

  //const proxyData = await proxyResponse.json();
  //podcastDetails.description = proxyData.contents;
  const PODCAST_DETAIL_CACHE_KEY = `podcastDetail_${podcastId}`;

  const cachedDetail = CacheService.getEntry<PodcastDetailsViewData>(
    PODCAST_DETAIL_CACHE_KEY
  );
  if (cachedDetail) {
    return cachedDetail;
  }

  try {
    const response = await fetch(PODCAST_DETAIL_URL);
    const data = await response.json();
    if (!data || !data.results || data.results.length === 0) {
      console.error('Podcast details not found');
      return null;
    }
    const podcastDetails = data.results[0];
    const descriptionUrl = podcastDetails.feedUrl;

    if (descriptionUrl) {
      try {
        const proxyResponse = await fetch(
          `https://corsproxy.io/?${encodeURIComponent(descriptionUrl)}`
        );
        const xmlText = await proxyResponse.text();

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        const descriptionNode = xmlDoc.querySelector('description');
        const cleanDescription = descriptionNode
          ? descriptionNode.textContent
          : 'No description available.';

        if (!proxyResponse.ok) {
          throw new Error(
            `Failed to fetch podcast description. Status: ${proxyResponse.status}`
          );
        }

        podcastDetails.description = cleanDescription;
      } catch (error) {
        console.error('Error fetching podcast description:', error);
        podcastDetails.description = 'No description available.';
      }
    }
    const mappedDetail = mapPodcastDetail(data);
    if (!mappedDetail) {
      return null;
    }

    CacheService.setEntry(PODCAST_DETAIL_CACHE_KEY, mappedDetail);
    return mappedDetail;
  } catch (error) {
    console.error('Error fetching podcast detail:', error);
    return null;
  }
};
