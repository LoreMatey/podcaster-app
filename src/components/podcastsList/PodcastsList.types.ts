interface PodcastItem {
  id: string;
  title: string;
  author: string;
  image: string;
}

interface PodcastsListProps {
  podcasts: PodcastItem[];
}

export type { PodcastsListProps };
