import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RequestStatus, User } from '../../types/models';

const USERS_URL = 'https://6ad75f9395e98f36aef25cbb.mockapi.io/users';

interface UsersState {
    items: User[];
    status: RequestStatus;
    error: string | null;
}

const initialState: UsersState = {
    items: [],
    status: 'idle',
    error: null,
};

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
    const response = await fetch(USERS_URL);
    if (!response.ok) {
        throw new Error(`Failed to load users: ${response.status}`);
    }
    return (await response.json()) as User[];
});

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message ?? 'Failed to load users';
            });
    },
});

export default usersSlice.reducer;