import React, { useState, useEffect } from 'react';
import PodcastCounter from '../podcastsCounter/PodcastCounter.component';
import styles from './SearchBar.module.css';

type SearchBarProps = {
  onSearch?: (searchTerm: string) => void;
  podcastCount?: number;
};

const SearchBar = ({ onSearch, podcastCount }: SearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (onSearch) {
        onSearch(searchTerm);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, onSearch]);

  return (
    <div className={styles.searchBar}>
      <div aria-live="polite" className={styles.searchControls}>
        <PodcastCounter count={podcastCount ?? 0} />
        <input
          id="searchInput"
          aria-label="Filter podcasts by name or author"
          className={styles.searchInput}
          type="text"
          placeholder="Filter podcasts..."
          value={searchTerm}
          onChange={handleInputChange}
        />
      </div>
    </div>
  );
};

export default SearchBar;
