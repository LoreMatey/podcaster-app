import type { EpisodesDetailResult } from '../types';
import type { PodcastDetailCardData } from '../views/podcastDetail/PodcastDetail.types';

export type PodcastFullData = PodcastDetailCardData & {
  trackCount: number;
  episodes: EpisodesDetailResult[];
};

export interface PodcastLayoutContext {
  podcastDetails: PodcastFullData;
}
