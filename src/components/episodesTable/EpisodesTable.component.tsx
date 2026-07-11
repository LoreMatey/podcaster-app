import type { EpisodesDetailResult } from '../../types';
import { formatDateToDDMMYY } from '../../utils/date.utils';
import { formatMillisecondsToMinutesSeconds } from '../../utils/time.utils';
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
              <th scope="row" className={styles.titleCell}>
                {episode.trackName}
              </th>
              <td className={styles.textMuted}>
                {formatDateToDDMMYY(episode.releaseDate)}
              </td>
              <td className={styles.textMuted}>
                {formatMillisecondsToMinutesSeconds(episode.trackTimeMillis)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EpisodesTable;
