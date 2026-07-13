import { Link } from 'react-router-dom';
import styles from './PodcastDetailsCard.module.css';
import type { PodcastDetailsCardProps } from './PodcastDetailsCard.types';

const PodcastDetailsCard = ({
  podcastId,
  image,
  title,
  author,
  description,
}: PodcastDetailsCardProps) => {
  const podcastDetailPath = `/podcast/${podcastId}`;

  return (
    <article className={styles.cardDetailContainer}>
      <Link to={podcastDetailPath} className={styles.imageLink}>
        <img
          className={styles.cardDetailImage}
          src={image}
          alt={`Portada del podcast ${title}`}
        />
      </Link>
      <hr className={styles.separator} />
      <Link to={podcastDetailPath} className={styles.cardDetailLink}>
        <h3 className={styles.cardDetailTitle}>
          {title}
        </h3>
        <p className={styles.cardDetailAuthor}>
          by {author}
        </p>
      </Link>
      <hr className={styles.separator} />
      <h4 className={styles.cardDetailDescriptionTitle}>Description:</h4>
      <div
        className={styles.cardDetailDescription}
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </article>
  );
};

export default PodcastDetailsCard;
