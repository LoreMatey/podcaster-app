import PodcastDetailsCard from '../../components/podcastDetailsCard/PodcastDetailsCard.component';
import { useEffect, useState } from 'react';
import type { EpisodesDetailResult } from '../../types';
import { useParams } from 'react-router-dom';
import { fetchPodcastDetail } from '../../services/podcastDetailService';
import { mapEpisodesList, mapPodcastDetail } from './podcastDetail.utils';
import type { PodcastDetailsViewData } from './PodcastDetail.types';
import EpisodesTable from '../../components/episodesTable/EpisodesTable.component';
import styles from './PodcastDetail.module.css';
import EpisodesCounter from '../../components/episodesCounter/EpisodesCounter.component';

const PodcastDetailView = () => {
  const { podcastId } = useParams();

  const [podcastDetails, setPodcastDetails] =
    useState<PodcastDetailsViewData | null>(null);
  const [isLoading, setIsLoading] = useState(() => !!podcastId);
  const [episodes, setEpisodes] = useState<EpisodesDetailResult[]>([]);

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
        setEpisodes(mapEpisodesList(detailResponse));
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
      className={styles.podcastDetailContainer}
    >
      <h2 id="podcast-section-title" className="sr-only">
        Podcast Details
      </h2>
      <PodcastDetailsCard
        image={podcastDetails.image}
        title={podcastDetails.title}
        author={podcastDetails.author}
        description={podcastDetails.description}
      />
      <div>
        <EpisodesCounter trackCount={podcastDetails.trackCount} />
        <EpisodesTable episodes={episodes} />
      </div>
    </section>
  );
};

export default PodcastDetailView;
