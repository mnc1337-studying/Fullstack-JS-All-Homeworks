import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RequestStatus, Todo } from '../../types/models';

const TODOS_URL = 'https://6ad75f9395e98f36aef25cbb.mockapi.io/todos';

interface TodosState {
    items: Todo[];
    status: RequestStatus;
    error: string | null;
}

const initialState: TodosState = {
    items: [],
    status: 'idle',
    error: null,
};

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
    const response = await fetch(TODOS_URL);
    if (!response.ok) {
        throw new Error(`Failed to load todos: ${response.status}`);
    }
    return (await response.json()) as Todo[];
});

const todosSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        toggleTodo(state, action: PayloadAction<string>) {
            const todo = state.items.find((item) => item.id === action.payload);
            if (todo) {
                todo.finished = !todo.finished;
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTodos.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchTodos.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message ?? 'Failed to load todos';
            });
    },
});

export const { toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;