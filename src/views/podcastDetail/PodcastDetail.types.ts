export interface PodcastDetailCardData {
  image: string;
  title: string;
  author: string;
  description: string;
}

export type PodcastDetailsViewData = PodcastDetailCardData & {
  trackCount: number;
};
