import styles from './Header.module.css';
import { useNavigation } from 'react-router-dom';

const Header = () => {
  const navigation = useNavigation();
  const isNavigating = navigation.state !== 'idle';

  return (
    <header className={styles.headerContainer}>
      <h1 className={styles.headerTitle}>Podcaster</h1>

      {isNavigating && <span className={styles.navigationLoader}>🎶</span>}
    </header>
  );
};

export default Header;
