import { useOutletContext, useParams } from 'react-router-dom';
import type { PodcastDetailsViewData } from './PodcastDetail.types';
import EpisodesTable from '../../components/episodesTable/EpisodesTable.component';
import EpisodesCounter from '../../components/episodesCounter/EpisodesCounter.component';

const PodcastDetailView = () => {
  const { podcastId } = useParams();

  const { podcastDetails } = useOutletContext<{
    podcastDetails: PodcastDetailsViewData;
  }>();

  if (!podcastId) {
    return (
      <section aria-label="Episodes List">
        <p>Impossible to display podcast details.</p>
        <p>No podcast ID provided.</p>
      </section>
    );
  }

  return (
    <section aria-label="Episodes List">
      <EpisodesCounter trackCount={podcastDetails.trackCount} />
      <EpisodesTable episodes={podcastDetails.episodes} podcastId={podcastId} />
    </section>
  );
};

export default PodcastDetailView;
