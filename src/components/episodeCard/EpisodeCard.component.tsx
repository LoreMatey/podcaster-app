import type { EpisodeCardProps } from './EpisodeCard.types';
import styles from './EpisodeCard.module.css';

const EpisodeCard = ({
  trackName,
  shortDescription,
  previewUrl,
}: EpisodeCardProps) => {
  const titleId = `episode-title-${trackName.replace(/\s+/g, '-').toLowerCase()}`;
  return (
    <div className={styles.episodeCardContainer}>
      <h3 id={titleId} className={styles.episodeCardTitle}>
        {trackName}
      </h3>
      <p
        className={styles.episodeCardDescription}
        dangerouslySetInnerHTML={{ __html: shortDescription }}
      ></p>
      <audio controls src={previewUrl} aria-labelledby={titleId}>
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

export default EpisodeCard;
