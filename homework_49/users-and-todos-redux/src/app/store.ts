import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './slices/todosSlice';
import usersReducer from './slices/usersSlice';

export const store = configureStore({
    reducer: {
        todos: todosReducer,
        users: usersReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;