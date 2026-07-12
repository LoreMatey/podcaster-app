import { useOutletContext, useParams } from 'react-router-dom';
import EpisodeCard from '../../components/episodeCard/EpisodeCard.component';
import type { PodcastLayoutContext } from '../../layouts/Podcast.types';

const EpisodeDetailView = () => {
  const { episodeId } = useParams<{ episodeId: string }>();
  const { podcastDetails } = useOutletContext<PodcastLayoutContext>();
  const episodeDetails = podcastDetails.episodes.find(
    (episode) => String(episode.trackId) === episodeId
  );

  if (!episodeDetails) {
    return (
      <section aria-label="Episode Detail">
        <p>Episode details are not available.</p>
      </section>
    );
  }

  return (
    <section aria-label="Episode Detail">
      <EpisodeCard
        trackName={episodeDetails.trackName}
        shortDescription={episodeDetails.shortDescription}
        previewUrl={episodeDetails.previewUrl ?? ''}
      />
    </section>
  );
};

export default EpisodeDetailView;
