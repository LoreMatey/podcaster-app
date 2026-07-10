import PodcastDetailsCard from '../../components/podcastDetailsCard/PodcastDetailsCard.component';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPodcastDetail } from '../../services/podcastDetailService';
import { mapPodcastDetail } from './podcastDetail.utils';
import type { PodcastDetailCardData } from './PodcastDetail.types';

const PodcastDetailView = () => {
  const { podcastId } = useParams();

  const [podcastDetails, setPodcastDetails] =
    useState<PodcastDetailCardData | null>(null);
  const [isLoading, setIsLoading] = useState(() => !!podcastId);

  useEffect(() => {
    if (!podcastId) return;

    let isMounted = true;

    const getPodcastDetail = async () => {
      try {
        if (isMounted) setIsLoading(true);
        const detailResponse = await fetchPodcastDetail(podcastId);

        if (!isMounted) return;

        if (!detailResponse) {
          setPodcastDetails(null);
          return;
        }
        setPodcastDetails(mapPodcastDetail(detailResponse));
      } catch (error) {
        console.error('Error fetching podcast detail:', error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    getPodcastDetail();

    return () => {
      isMounted = false;
    };
  }, [podcastId]);

  if (!podcastId) {
    return <p>Podcast id is required.</p>;
  }

  if (isLoading) {
    return <p>Loading podcast details...</p>;
  }

  if (!podcastDetails) {
    return <p>Podcast details are not available.</p>;
  }

  return (
    <section aria-labelledby="podcast-section-title">
      <h2 id="podcast-section-title" className="sr-only">
        Podcast Details
      </h2>
      <PodcastDetailsCard
        image={podcastDetails.image}
        title={podcastDetails.title}
        author={podcastDetails.author}
        description={podcastDetails.description}
      />
    </section>
  );
};

export default PodcastDetailView;
