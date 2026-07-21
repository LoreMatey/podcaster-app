import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './PodcastDetailsCard.module.css';
import type { PodcastDetailsCardProps } from './PodcastDetailsCard.types';
import { getPlainTextDescription } from '../../utils/text.utils';

const PodcastDetailsCard = ({
  podcastId,
  image,
  title,
  author,
  description,
}: PodcastDetailsCardProps) => {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const podcastDetailPath = `/podcast/${podcastId}`;

  const plainTextDescription = getPlainTextDescription(description);

  const shouldShowDescriptionToggle = plainTextDescription.length > 260;

  const descriptionClassName =
    shouldShowDescriptionToggle && !isDescriptionExpanded
      ? `${styles.cardDetailDescription} ${styles.cardDetailDescriptionCollapsed}`
      : styles.cardDetailDescription;

  return (
    <article className={styles.cardDetailContainer}>
      <Link to={podcastDetailPath} className={styles.imageLink}>
        <img
          className={styles.cardDetailImage}
          src={image}
          alt={`Podcast cover art for: ${title}`}
        />
      </Link>
      <hr className={styles.separator} />
      <Link to={podcastDetailPath} className={styles.cardDetailLink}>
        <h3 className={styles.cardDetailTitle}>{title}</h3>
        <p className={styles.cardDetailAuthor}>by {author}</p>
      </Link>
      <hr className={styles.separator} />
      <h4 className={styles.cardDetailDescriptionTitle}>Description:</h4>
      <div
        className={descriptionClassName}
        dangerouslySetInnerHTML={{ __html: description }}
      />
      {shouldShowDescriptionToggle && (
        <button
          type="button"
          className={styles.descriptionToggleButton}
          onClick={() => setIsDescriptionExpanded((prevState) => !prevState)}
          aria-expanded={isDescriptionExpanded}
        >
          {isDescriptionExpanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </article>
  );
};

export default PodcastDetailsCard;
