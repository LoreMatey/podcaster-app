import PodcastsList from '../../components/podcastsList/PodcastsList.component';
import { useEffect, useState } from 'react';
import { fetchPodcasts } from '../../services/podcastService';
import type { Podcast } from '../../types';

const HomeView = () => {
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);

  useEffect(() => {
    const getPodcasts = async () => {
      try {
        const fetchedPodcasts = await fetchPodcasts();
        setPodcasts(fetchedPodcasts);
      } catch (error) {
        console.error('Error fetching podcasts:', error);
      }
    };
    getPodcasts();
  }, []);

  return (
    <section>
      <PodcastsList podcasts={podcasts} />
    </section>
  );
};

export default HomeView;
