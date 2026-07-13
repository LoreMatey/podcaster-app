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

      {isNavigating && (
        <div role="status" aria-atomic="true" aria-live="polite">
          <span aria-hidden="true" className={styles.navigationLoader}>
            🎶
          </span>
          <span className="sr-only">Loading page...</span>
        </div>
      )}
    </header>
  );
};

export default Header;
