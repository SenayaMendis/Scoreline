
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SportsEvent } from '../sports/sportsApi';

const STORAGE_KEY = 'scoreline_favourites';

interface FavouritesState {
    items: SportsEvent[];
    loading: boolean;
}

const initialState: FavouritesState = {
    items: [],
    loading: false,
};

export const loadFavourites = createAsyncThunk(
    'favourites/load',
    async () => {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        return saved ? (JSON.parse(saved) as SportsEvent[]) : [];
    },
);

const favouritesSlice = createSlice({
    name: 'favourites',
    initialState,
    reducers: {
        addFavourite: (state, action: PayloadAction<SportsEvent>) => {
            if (!state.items.some((item) => item.id === action.payload.id)) {
                state.items.push(action.payload);
            }
        },
        removeFavourite: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload,
            );
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadFavourites.pending, (state) => {
                state.loading = true;
            })
            .addCase(loadFavourites.fulfilled, (state, action) => {
                state.items = action.payload;
                state.loading = false;
            })
            .addCase(loadFavourites.rejected, (state) => {
                state.loading = false;
            });
    },
});

export const { addFavourite, removeFavourite } =
    favouritesSlice.actions;

export default favouritesSlice.reducer;
