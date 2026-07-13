import { Link } from 'react-router-dom';
import type { EpisodesDetailResult } from '../../types';
import { formatDateToDDMMYY } from '../../utils/date.utils';
import { formatMillisecondsToMinutesSeconds } from '../../utils/time.utils';
import styles from './EpisodesTable.module.css';

const EpisodesTable = ({
  episodes,
  podcastId,
}: {
  episodes: EpisodesDetailResult[];
  podcastId: string;
}) => {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <caption className="sr-only">
          List of podcast episodes with titles, release dates, and durations
        </caption>
        <thead>
          <tr>
            <th scope="col">Title</th>
            <th scope="col">Date</th>
            <th scope="col">Duration</th>
          </tr>
        </thead>
        <tbody>
          {episodes.map((episode) => (
            <tr key={episode.trackId}>
              <th scope="row" className={styles.titleCell}>
                <Link
                  to={`/podcast/${podcastId}/episode/${episode.trackId}`}
                  className={styles.titleLink}
                >
                  {episode.trackName}
                </Link>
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
