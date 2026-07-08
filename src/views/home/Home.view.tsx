import styles from './Home.module.css';
import PodcastsList from '../../components/podcastsList/PodcastsList.component';

const hardcodedPodcasts = [
  {
    id: '1',
    title: 'TINY DESK CONCERTS - VIDEO',
    author: 'NPR',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv3kfAcfkEC03sOcLwhNt6AiWWrFfiM2GwYaPD2YPs8g&s=10',
  },
  {
    id: '2',
    title: 'SONG EXPLODER',
    author: 'Song Exploder',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx3tP2k-J-j-bMqznmTneC01AcDfS4F3JD8mTGcC9TKg&s=10',
  },
  {
    id: '3',
    title: 'TINY DESK CONCERTS - VIDEO',
    author: 'NPR',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv3kfAcfkEC03sOcLwhNt6AiWWrFfiM2GwYaPD2YPs8g&s=10',
  },
  {
    id: '4',
    title: 'SONG EXPLODER',
    author: 'Song Exploder',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx3tP2k-J-j-bMqznmTneC01AcDfS4F3JD8mTGcC9TKg&s=10',
  },
];

const HomeView = () => {
  return (
    <section className={styles.podcastListContainer}>
      <PodcastsList podcasts={hardcodedPodcasts} />
    </section>
  );
};

export default HomeView;
