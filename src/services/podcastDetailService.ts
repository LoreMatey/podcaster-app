import type { PodcastDetailApiResponse } from '../types';

export const fetchPodcastDetail = async (
  podcastId: string
): Promise<PodcastDetailApiResponse | undefined> => {
  const PODCAST_DETAIL_URL = `https://itunes.apple.com/lookup?id=${podcastId}&media=podcast&entity=podcastEpisode&limit=20`;

  //   Se ha optado por usar corsproxy.io en lugar de api.allorigins.win ya que este último devolvía constantemente un 408 y no pintaba la descripción del podcast. No obstante, dejo comentado el código de api.allorigins.win por si en un futuro se quiere volver a usar:

  // const proxyResponse = await fetch(
  //   `https://api.allorigins.win/get?url=${encodeURIComponent(descriptionUrl)}`,
  //   { headers: { Accept: 'application/json' } }
  // );

  // y luego...

  //const proxyData = await proxyResponse.json();
  //podcastDetails.description = proxyData.contents;

  try {
    const response = await fetch(PODCAST_DETAIL_URL);
    const data = await response.json();
    if (!data || !data.results || data.results.length === 0) {
      console.error('Podcast details not found');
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
    return data;
  } catch (error) {
    console.error('Error fetching podcast detail:', error);
  }
};
