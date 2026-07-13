import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import HomeView from './views/home/Home.view';
import PodcastDetailView from './views/podcastDetail/PodcastDetail.view';
import PodcastLayout from './layouts/Podcast.layout';
import EpisodeDetailView from './views/episodeDetail/EpisodeDetail.view';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <HomeView />,
      },
      {
        path: '/podcast/:podcastId',
        element: <PodcastLayout sectionName="Podcast Details" />,
        children: [
          {
            index: true,
            element: <PodcastDetailView />,
          },
          {
            path: '/podcast/:podcastId/episode/:episodeId',
            element: <EpisodeDetailView />,
          },
        ],
      },
    ],
  },
]);
