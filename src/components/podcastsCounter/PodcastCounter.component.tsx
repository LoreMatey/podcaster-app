import styles from './PodcastCounter.module.css';

type PodcastCounterProps = {
  count: number;
};

const PodcastCounter = ({ count }: PodcastCounterProps) => {
  return <p className={styles.counter}>{count}</p>;
};

export default PodcastCounter;
