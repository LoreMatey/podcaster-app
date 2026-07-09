export interface PodcastApi {
  id: { attributes: { 'im:id': string } };
  title: { label: string };
  'im:artist': { label: string };
  'im:image': Array<{ label: string }>;
}
