import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

const ApiBaseUrl = 'https://jsonplaceholder.typicode.com';

interface comment{
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}

interface Comments{
    list: comment[];
}

const initialState: Comments = {
    list: []
};

export const fetchComments = createAsyncThunk(
    'comments/fetchComments',
    async (id: number) => {
        const response = await fetch(`${ApiBaseUrl}/posts/${id}/comments`);
        return response.json() as Promise<comment[]>;
    }
)

const CommentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {
        setComments(state, action: PayloadAction<comment[]>) {
            state.list = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchComments.fulfilled, (state, action: PayloadAction<comment[]>) => {
            state.list = action.payload;
        });
    }
});

export const { setComments } = CommentsSlice.actions;

export default CommentsSlice.reducer;