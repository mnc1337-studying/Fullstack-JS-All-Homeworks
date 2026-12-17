import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchTodos, toggleTodo } from '../../app/slices/todosSlice';
import styles from './Todos.module.scss';

export function Todos() {
    const dispatch = useAppDispatch();
    const { items, status, error } = useAppSelector((state) => state.todos);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchTodos());
        }
    }, [dispatch, status]);

    return (
        <section>
            <h1>Todos</h1>

            {status === 'loading' && <p>Loading todos...</p>}
            {status === 'failed' && <p className={styles.error}>{error}</p>}

            {status === 'succeeded' && (
                <ul className={styles.list}>
                    {items.map((todo) => (
                        <li key={todo.id}>
                            <label className={styles.item}>
                                <input
                                    type="checkbox"
                                    checked={todo.finished}
                                    onChange={() => dispatch(toggleTodo(todo.id))}
                                />
                                <span className={todo.finished ? styles.finished : ''}>
                                    {todo.title}
                                </span>
                                <span className={styles.day}>{todo.creationDay}</span>
                                <span className={styles.status}>
                                    {todo.finished ? 'finished' : 'in process'}
                                </span>
                            </label>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}