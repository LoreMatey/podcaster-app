export interface PodcastApi {
  id: { attributes: { 'im:id': string } };
  title: { label: string };
  'im:artist': { label: string };
  'im:image': Array<{ label: string }>;
}

export type Podcast = {
  id: string;
  title: string;
  author: string;
  image: string;
};
