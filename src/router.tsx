import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import HomeView from './views/home/Home.view';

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
        element: <div>Podcast Detail View</div>,
      },
      {
        path: '/podcast/:podcastId/episode/:episodeId',
        element: <div>Episode Detail View</div>,
      },
    ],
  },
]);
