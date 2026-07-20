import { Outlet, useParams } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { fetchPodcastDetail } from '../services/podcastDetail.service';
import styles from './Podcast.module.css';
import PodcastDetailsCard from '../components/podcastDetailsCard/PodcastDetailsCard.component';
import type { PodcastFullData, PodcastLayoutContext } from './Podcast.types';

const PodcastLayout = ({ sectionName }: { sectionName: string }) => {
  const { podcastId } = useParams<{ podcastId: string }>();
  const [isLoading, setIsLoading] = useState(() => !!podcastId);
  const [podcastDetails, setPodcastDetails] = useState<PodcastFullData | null>(
    null
  );
  const contextValue = useMemo<PodcastLayoutContext | null>(
    () => (podcastDetails ? { podcastDetails } : null),
    [podcastDetails]
  );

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
        setPodcastDetails(detailResponse);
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
    <section
      aria-labelledby="podcast-section-title"
      className={styles.podcastSectionContainer}
    >
      <h2 id="podcast-section-title" className="sr-only">
        {sectionName}
      </h2>
      <PodcastDetailsCard
        podcastId={podcastId}
        image={podcastDetails.image}
        title={podcastDetails.title}
        author={podcastDetails.author}
        description={podcastDetails.description}
      />
      <div className={styles.podcastContentSlot}>
        <Outlet context={contextValue} />
      </div>
    </section>
  );
};

export default PodcastLayout;
