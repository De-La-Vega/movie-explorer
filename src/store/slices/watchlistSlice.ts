import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WatchlistState {
    ids: string[];
}

const initialState: WatchlistState = { ids: [] };

export const watchlistSlice = createSlice({
    name: 'watchlist',
    initialState,
    reducers: {
        addToWatchlist: (state, action: PayloadAction<string>) => {
            if (!state.ids.includes(action.payload)) state.ids.push(action.payload);
        },
        removeFromWatchlist: (state, action: PayloadAction<string>) => {
            state.ids = state.ids.filter((id) => id !== action.payload);
        },
    },
});

export const { addToWatchlist, removeFromWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;
