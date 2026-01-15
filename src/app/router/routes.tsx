import type { RouteObject } from 'react-router-dom';

import {
  SkillsFeedPage,
  SkillPage,
  FavoritesPage,
  LoginPage,
  UserProfilePage,
  NotFoundPage,
  ServerErrorPage,
} from '@/pages';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <SkillsFeedPage />,
  },
  {
    path: '/skills',
    element: <SkillsFeedPage />,
  },
  {
    path: '/favorites',
    element: <FavoritesPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/profile',
    element: <UserProfilePage />,
  },
  {
    path: '/skill/:id',
    element: <SkillPage />,
  },
  {
    path: '/500',
    element: <ServerErrorPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

