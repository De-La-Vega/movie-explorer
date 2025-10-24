import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SearchState {
    lastQuery: string;
    currentTerm: string;
}

const initialState: SearchState = {
    lastQuery: "",
    currentTerm: "",
};

export const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setSearchTerm: (state, action: PayloadAction<string>) => {
            state.currentTerm = action.payload;
        },
        setLastQuery: (state, action: PayloadAction<string>) => {
            state.lastQuery = action.payload;
        },
        resetSearch: (state) => {
            state.currentTerm = "";
            state.lastQuery = "";
        },
    },
});

export const { setSearchTerm, setLastQuery, resetSearch } = searchSlice.actions;
export default searchSlice.reducer;
