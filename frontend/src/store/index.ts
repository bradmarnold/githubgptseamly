import { configureStore } from '@reduxjs/toolkit';
import appReducer from './slices/appSlice';
import canvasReducer from './slices/canvasSlice';
import historyReducer from './slices/historySlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    canvas: canvasReducer,
    history: historyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;