import React from 'react';
import type { PodcastCardProps } from './PodcastCard.types';
import styles from './PodcastCard.module.css';

const PodcastCard: React.FC<PodcastCardProps> = ({
  title,
  author,
  imageUrl,
}) => {
  return (
    <div className={styles.cardOuterContainer}>
      <div className={styles.cardInnerContainer}>
        <img className={styles.cardImage} src={imageUrl} alt={title} />
        <h4 className={styles.cardTitle}>{title}</h4>
        <p>{`Author: ${author}`}</p>
      </div>
    </div>
  );
};

export default PodcastCard;
