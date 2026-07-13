import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import HomeView from './views/home/Home.view';
import PodcastDetailView from './views/podcastDetail/PodcastDetail.view';
import PodcastLayout from './layouts/Podcast.layout';
import EpisodeDetailView from './views/episodeDetail/EpisodeDetail.view';
import { waitForRouteTransition } from './utils/delay.utils';

const demoLoader = async () => {
  await waitForRouteTransition(900);
  return null;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <HomeView />,
        loader: demoLoader,
      },
      {
        path: '/podcast/:podcastId',
        element: <PodcastLayout sectionName="Podcast Details" />,
        children: [
          {
            index: true,
            element: <PodcastDetailView />,
            loader: demoLoader,
          },
          {
            path: '/podcast/:podcastId/episode/:episodeId',
            element: <EpisodeDetailView />,
            loader: demoLoader,
          },
        ],
      },
    ],
  },
]);
