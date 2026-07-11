import PodcastCard from '../podcastCard/PodcastCard.component';
import styles from './PodcastsList.module.css';
import type { PodcastsListProps } from './PodcastsList.types';

const PodcastsList: React.FC<PodcastsListProps> = ({ podcasts }) => {
  return (
    <ul className={styles.podcastListContainer}>
      {podcasts.map((podcast) => (
        <PodcastCard
          key={podcast.id}
          id={podcast.id}
          title={podcast.title}
          author={podcast.author}
          imageUrl={podcast.image}
        />
      ))}
    </ul>
  );
};

export default PodcastsList;
