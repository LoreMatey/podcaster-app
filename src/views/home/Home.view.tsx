import PodcastsList from '../../components/podcastsList/PodcastsList.component';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchPodcasts } from '../../services/podcast.service';
import type { Podcast } from '../../types';
import SearchBar from '../../components/searchBar/SearchBar.component';

const HomeView = () => {
  const [allPodcasts, setAllPodcasts] = useState<Podcast[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const getPodcasts = async () => {
      try {
        const fetchedPodcasts = await fetchPodcasts();
        setAllPodcasts(fetchedPodcasts);
      } catch (error) {
        console.error('Error fetching podcasts:', error);
      }
    };
    getPodcasts();
  }, []);

  const handleSearch = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const podcasts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    if (!normalizedSearch) {
      return allPodcasts;
    }

    return allPodcasts.filter(
      (podcast) =>
        podcast.title.toLowerCase().includes(normalizedSearch) ||
        podcast.author.toLowerCase().includes(normalizedSearch)
    );
  }, [allPodcasts, searchTerm]);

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
