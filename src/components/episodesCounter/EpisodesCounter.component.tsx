import styles from './EpisodesCounter.module.css';
import type { EpisodesCounterProps } from './EpisodesCounter.types';

const EpisodesCounter = ({ trackCount }: EpisodesCounterProps) => {
  return (
    <div className={styles.episodesCounterContainer}>
      <div className={styles.episodesCounterContent}>
        <h3 id="episodes-count-title" className={styles.episodesCounterTitle}>
          Episodes:
        </h3>
        <p className={styles.episodesCounterText}>{trackCount}</p>
      </div>
    </div>
  );
};

export default EpisodesCounter;
