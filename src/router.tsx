import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import HomeView from './views/home/Home.view';
import PodcastDetailView from './views/podcastDetail/PodcastDetail.view';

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
        element: <PodcastDetailView />,
      },
      {
        path: '/podcast/:podcastId/episode/:episodeId',
        element: <div>Episode Detail View</div>,
      },
    ],
  },
]);
