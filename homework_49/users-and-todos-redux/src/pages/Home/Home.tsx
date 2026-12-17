import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchTodos } from '../../app/slices/todosSlice';
import { fetchUsers } from '../../app/slices/usersSlice';
import styles from './Home.module.scss';

export function Home() {
    const dispatch = useAppDispatch();
    const todos = useAppSelector((state) => state.todos);
    const users = useAppSelector((state) => state.users);

    useEffect(() => {
        if (todos.status === 'idle') {
            dispatch(fetchTodos());
        }
        if (users.status === 'idle') {
            dispatch(fetchUsers());
        }
    }, [dispatch, todos.status, users.status]);

    const completedCount = todos.items.filter((todo) => todo.finished).length;

    return (
        <section>
            <h1>Home</h1>
            <div className={styles.grid}>
                <div className={styles.card}>
                    <h2>Todos</h2>
                    <p>Status: {todos.status}</p>
                    <p>
                        Finished: {completedCount} out of {todos.items.length}
                    </p>
                </div>

                <div className={styles.card}>
                    <h2>Users</h2>
                    <p>Status: {users.status}</p>
                    <p>Total: {users.items.length}</p>
                </div>
            </div>
        </section>
    );
}