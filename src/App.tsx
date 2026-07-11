import Header from './components/header/Header.component';
import styles from './App.module.css';
import { Outlet } from 'react-router-dom';
function App() {
  return (
    <div className={styles.appContainer}>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
