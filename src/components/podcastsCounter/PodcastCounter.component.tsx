import styles from './PodcastCounter.module.css';

type PodcastCounterProps = {
  count: number;
};

const PodcastCounter = ({ count }: PodcastCounterProps) => {
  return <output className={styles.counter}>{count}</output>;
};

export default PodcastCounter;
