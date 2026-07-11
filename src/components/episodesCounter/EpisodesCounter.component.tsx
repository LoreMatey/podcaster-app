import styles from './EpisodesCounter.module.css';
import type { EpisodesCounterProps } from './EpisodesCounter.types';

const EpisodesCounter = ({ trackCount }: EpisodesCounterProps) => {
  return (
    <div className={styles.episodesCounterContainer}>
      <div className={styles.episodesCounterContent}>
        <h4 className={styles.episodesCounterTitle}>Episodes:</h4>
        <p className={styles.episodesCounterText}>{trackCount}</p>
      </div>
    </div>
  );
};

export default EpisodesCounter;
