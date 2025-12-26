import { configureStore } from '@reduxjs/toolkit';
import aticlesReducer from './slice/page';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import usersReducer from './slice/user';
import commentReducer from './slice/comment';

export const store = configureStore({
  reducer: {
    aticles: aticlesReducer,
    users: usersReducer,
    comment: commentReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
