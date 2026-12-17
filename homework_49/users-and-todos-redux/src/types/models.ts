export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface Todo {
    id: string;
    title: string;
    finished: boolean;
    creationDay: string;
}

export interface User {
    id: string;
    name: string;
    avatar: string;
    createdAt: string;
}