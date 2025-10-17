import { configureStore } from "@reduxjs/toolkit";
import CommentReducer from "./slice/CommentSlice"
import { CommentApi } from "../services/FetchApi";


export const store = configureStore({
  reducer: {
    [CommentApi.reducerPath]: CommentApi.reducer,
    comments: CommentReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(CommentApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;