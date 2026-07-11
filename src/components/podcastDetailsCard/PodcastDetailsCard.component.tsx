import styles from './PodcastDetailsCard.module.css';
import type { PodcastDetailsCardProps } from './PodcastDetailsCard.types';

const PodcastDetailsCard = ({
  image,
  title,
  author,
  description,
}: PodcastDetailsCardProps) => {
  return (
    <article className={styles.cardDetailContainer}>
      <img
        className={styles.cardDetailImage}
        src={image}
        alt={`Portada del podcast ${title}`}
      />
      <hr className={styles.separator} />
      <h3 className={styles.cardDetailTitle}>{title}</h3>
      <p className={styles.cardDetailAuthor}>by {author}</p>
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
