import React from 'react';
import { Link } from 'react-router-dom';
import type { PodcastCardProps } from './PodcastCard.types';
import styles from './PodcastCard.module.css';

const PodcastCard: React.FC<PodcastCardProps> = ({
  id,
  title,
  author,
  imageUrl,
}) => {
  return (
    <li className={styles.cardOuterContainer}>
      <Link to={`/podcast/${id}`} className={styles.cardLink}>
        <img className={styles.cardImage} src={imageUrl} alt={title} />
        <h4 className={styles.cardTitle}>{title}</h4>
        <p className={styles.cardParagraph}>{`Author: ${author}`}</p>
      </Link>
    </li>
  );
};

export default PodcastCard;
