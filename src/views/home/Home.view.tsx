import PodcastsList from '../../components/podcastsList/PodcastsList.component';
import { useEffect, useState } from 'react';
import { fetchPodcasts } from '../../services/podcastService';
import type { Podcast } from '../../types';
import SearchBar from '../../components/searchBar/SearchBar.component';

const HomeView = () => {
  const [allPodcasts, setAllPodcasts] = useState<Podcast[]>([]);
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);

  useEffect(() => {
    const getPodcasts = async () => {
      try {
        const fetchedPodcasts = await fetchPodcasts();
        setAllPodcasts(fetchedPodcasts);
        setPodcasts(fetchedPodcasts);
      } catch (error) {
        console.error('Error fetching podcasts:', error);
      }
    };
    getPodcasts();
  }, []);

  const handleSearch = (value: string) => {
    const normalizedSearch = value.trim().toLowerCase();
    if (!normalizedSearch) {
      setPodcasts(allPodcasts);
      return;
    }

    const filteredPodcasts = allPodcasts.filter(
      (podcast) =>
        podcast.title.toLowerCase().includes(normalizedSearch) ||
        podcast.author.toLowerCase().includes(normalizedSearch)
    );

    setPodcasts(filteredPodcasts);
  };

  return (
    <section aria-labelledby="home-section-title">
      <h2 id="home-section-title" className="sr-only">
        Home: podcasts list view
      </h2>
      <SearchBar onSearch={handleSearch} podcastCount={podcasts.length} />
      <PodcastsList podcasts={podcasts} />
    </section>
  );
};

export default HomeView;
