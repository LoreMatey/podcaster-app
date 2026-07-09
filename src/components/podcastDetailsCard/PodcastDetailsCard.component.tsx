import styles from './PodcastDetailsCard.module.css';

interface PodcastDetailsCardProps {
  image: string;
  title: string;
  author: string;
  description: string;
}
const PodcastDetailsCard = ({
  image,
  title,
  author,
  description,
}: PodcastDetailsCardProps) => {
  return (
    <aside className={styles.cardDetailContainer}>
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
      <p className={styles.cardDetailDescription}>{description}</p>
    </aside>
  );
};

export default PodcastDetailsCard;
