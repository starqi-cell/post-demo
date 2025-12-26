import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

const ApiBaseUrl = 'https://jsonplaceholder.typicode.com';

interface Page{
    userId: number;
    id: number;
    title: string;
    body: string;
}

interface Pages{
    list: Page[];
}

const initialState: Pages = {
    list: []
};

export const fetchAticles = createAsyncThunk(
    'aticles/fetchAticles',
    async () => {
        const response = await fetch(`${ApiBaseUrl}/posts`);
        return response.json() as Promise<Page[]>;
    }
)

const AticlesSlice = createSlice({
    name: 'aticles',
    initialState,
    reducers: {
        setAticles(state, action: PayloadAction<Page[]>) {
            state.list = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchAticles.fulfilled, (state, action: PayloadAction<Page[]>) => {
            state.list = action.payload;
        });
    }
});

export const { setAticles } = AticlesSlice.actions;

export default AticlesSlice.reducer;