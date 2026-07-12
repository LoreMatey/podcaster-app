import { useOutletContext } from 'react-router-dom';
import type { PodcastDetailsViewData } from './PodcastDetail.types';
import EpisodesTable from '../../components/episodesTable/EpisodesTable.component';
import EpisodesCounter from '../../components/episodesCounter/EpisodesCounter.component';

const PodcastDetailView = () => {
  const { podcastDetails } = useOutletContext<{
    podcastDetails: PodcastDetailsViewData;
  }>();

  return (
    <section aria-label="Episodes List">
      <EpisodesCounter trackCount={podcastDetails.trackCount} />
      <EpisodesTable episodes={podcastDetails.episodes} />
    </section>
  );
};

export default PodcastDetailView;
