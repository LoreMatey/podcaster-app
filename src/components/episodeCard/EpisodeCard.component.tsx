import type { EpisodeCardProps } from './EpisodeCard.types';
import styles from './EpisodeCard.module.css';

const EpisodeCard = ({
  trackName,
  shortDescription,
  previewUrl,
}: EpisodeCardProps) => {
  return (
    <div className={styles.episodeCardContainer}>
      <h4 className={styles.episodeCardTitle}>{trackName}</h4>
      <p
        className={styles.episodeCardDescription}
        dangerouslySetInnerHTML={{ __html: shortDescription }}
      ></p>
      <audio controls src={previewUrl}>
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

export default EpisodeCard;
