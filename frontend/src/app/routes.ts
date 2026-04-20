import { createBrowserRouter } from 'react-router';
import LandingPage from './components/LandingPage';
import InboxPage from './components/InboxPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LandingPage,
  },
  {
    path: '/inbox',
    Component: InboxPage,
  },
]);
