export interface PodcastApi {
  id: { attributes: { 'im:id': string } };
  'im:name': { label: string };
  'im:artist': { label: string };
  'im:image': Array<{ label: string }>;
}

export type Podcast = {
  id: string;
  title: string;
  author: string;
  image: string;
};

export interface PodcastCollectionResult {
  artworkUrl100?: string;
  artworkUrl600?: string;
  collectionName?: string;
  artistName?: string;
  feedUrl?: string;
  description?: string;
  trackCount: number;
}

export interface EpisodesDetailResult {
  trackId: number;
  trackName: string;
  releaseDate: string;
  trackTimeMillis: number;
  shortDescription?: string;
  previewUrl: string;
}

export type PodcastLookupResult = PodcastCollectionResult &
  Partial<EpisodesDetailResult>;

export interface PodcastDetailApiResponse {
  resultCount: number;
  results: PodcastLookupResult[];
}
