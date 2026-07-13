import { useDemo } from '../../hooks/useDemo';
import styles from './DemoControls.module.css';

const DemoControls = () => {
  const { isDelayEnabled, toggleDelay } = useDemo();

  return (
    <div
      className={`${styles.demoContainer}${isDelayEnabled ? ` ${styles['has-active-button']}` : ''}`}
    >
      <button
        onClick={toggleDelay}
        className={isDelayEnabled ? styles.btnActive : styles.btnInactive}
      >
        {isDelayEnabled ? '🐢 Delay Active (900ms)' : '⚡ No delay active'}
      </button>
    </div>
  );
};

export default DemoControls;
