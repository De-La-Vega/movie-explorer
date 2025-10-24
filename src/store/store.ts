import { configureStore } from '@reduxjs/toolkit';

import { moviesApi } from './moviesApi';
import watchlistReducer from './slices/watchlistSlice';
import searchReducer from './slices/searchSlice';

export const makeStore = () => {
    return configureStore({
        reducer: {
            search: searchReducer,
            watchlist: watchlistReducer,
            [moviesApi.reducerPath]: moviesApi.reducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(moviesApi.middleware),
    });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
