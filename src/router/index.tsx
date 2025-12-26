import React from 'react';
import type { RouteObject } from 'react-router-dom';

const List=React.lazy(()=>import('../pages/list'));
const Detail=React.lazy(()=>import('../pages/detail'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <List />
  },
  {
    path: '/detail/:id',
    element: <Detail />
  }
];

export default routes;