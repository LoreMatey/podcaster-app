import Header from './components/header/Header.component';
import styles from './App.module.css';
import { Outlet } from 'react-router-dom';
import DemoControls from './components/demoControls/DemoControls.component';

function App() {
  const isDevMode = import.meta.env.DEV;
  return (
    <div className={styles.appContainer}>
      <Header />
      {isDevMode && <DemoControls />}
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
