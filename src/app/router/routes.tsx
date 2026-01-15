import type { RouteObject } from 'react-router-dom';

import {
  SkillsFeedPage,
  SkillPage,
  FavoritesPage,
  LoginPage,
  RegistrationPage,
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
    path: '/registration',
    element: <RegistrationPage />,
  },
  {
    path: '/profile',
    element: <UserProfilePage />,
  },
  {
    path: '/profile/details',
    element: <UserProfilePage />,
  },
  {
    path: '/profile/requests',
    element: <UserProfilePage />,
  },
  {
    path: '/profile/exchanges',
    element: <UserProfilePage />,
  },
  {
    path: '/profile/skills',
    element: <UserProfilePage />,
  },
  {
    path: '/profile/favorites',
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
    path: '/404',
    element: <NotFoundPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

