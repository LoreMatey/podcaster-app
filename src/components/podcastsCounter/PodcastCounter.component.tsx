import styles from './PodcastCounter.module.css';
import type { PodcastCounterProps } from './PodcastCounter.types';

const PodcastCounter = ({ count }: PodcastCounterProps) => {
  return <output className={styles.counter}>{count}</output>;
};

export default PodcastCounter;
