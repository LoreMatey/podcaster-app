import type { EpisodesDetailResult } from '../../types';
import styles from './EpisodesTable.module.css';

const EpisodesTable = ({ episodes }: { episodes: EpisodesDetailResult[] }) => {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Date</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {episodes.map((episode) => (
            <tr key={episode.trackId}>
              <td className={styles.titleCell}>{episode.trackName}</td>
              <td className={styles.textMuted}>{episode.releaseDate}</td>
              <td className={styles.textMuted}>
                {Math.floor(episode.trackTimeMillis / 60000)} min
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EpisodesTable;
