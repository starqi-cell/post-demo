import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

const ApiBaseUrl = 'https://jsonplaceholder.typicode.com';

interface user{
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        city: string;
        suite: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        }
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    }
}

interface UserState {
    list: user[];
}

const initialState: UserState = {
    list: []
}; 

export const fetchUsers = createAsyncThunk(
    'users/fetchUsers',
    async () => {
        const response = await fetch(`${ApiBaseUrl}/users`);
        return response.json() as Promise<user[]>;
    }
)

const UsersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        setUsers(state, action: PayloadAction<user[]>) {
            state.list = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchUsers.fulfilled, (state, action: PayloadAction<user[]>) => {
            state.list = action.payload;
        });
    }
});

export const { setUsers } = UsersSlice.actions;

export default UsersSlice.reducer;