import styles from './Header.module.css';
import { Link, useNavigation } from 'react-router-dom';

const Header = () => {
  const navigation = useNavigation();
  const isNavigating = navigation.state !== 'idle';

  return (
    <header className={styles.headerContainer}>
      <h1>
        <Link to="/" className={styles.headerTitle}>
          Podcaster
        </Link>
      </h1>

      {isNavigating && <span className={styles.navigationLoader}>🎶</span>}
    </header>
  );
};

export default Header;
