import HomeView from './views/home/Home.view';
import Header from './components/header/Header.component';
import styles from './App.module.css';
function App() {
  return (
    <div className={styles.appContainer}>
      <Header />
      <main>
        <HomeView />
      </main>
    </div>
  );
}

export default App;
