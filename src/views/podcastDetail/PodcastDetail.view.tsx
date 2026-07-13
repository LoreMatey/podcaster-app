import { useOutletContext, useParams } from 'react-router-dom';
import EpisodesTable from '../../components/episodesTable/EpisodesTable.component';
import EpisodesCounter from '../../components/episodesCounter/EpisodesCounter.component';
import type { PodcastLayoutContext } from '../../layouts/Podcast.types';

const PodcastDetailView = () => {
  const { podcastId } = useParams();
  const { podcastDetails } = useOutletContext<PodcastLayoutContext>();

  if (!podcastId) {
    return (
      <section aria-label="Podcast details error">
        <p>Impossible to display podcast details.</p>
        <p>No podcast ID provided.</p>
      </section>
    );
  }

  return (
    <section aria-labelledby="episodes-count-title">
      <EpisodesCounter trackCount={podcastDetails.trackCount} />
      <EpisodesTable episodes={podcastDetails.episodes} podcastId={podcastId} />
    </section>
  );
};

export default PodcastDetailView;
