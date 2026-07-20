import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { router } from './router.tsx';
import { RouterProvider } from 'react-router-dom';
import { DemoProvider } from './context/Demo.provider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DemoProvider>
      <RouterProvider router={router} />
    </DemoProvider>
  </StrictMode>
);
