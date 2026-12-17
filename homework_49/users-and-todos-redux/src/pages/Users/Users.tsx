import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchUsers } from '../../app/slices/usersSlice';
import styles from './Users.module.scss';

export function Users() {
    const dispatch = useAppDispatch();
    const { items, status, error } = useAppSelector((state) => state.users);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchUsers());
        }
    }, [dispatch, status]);

    return (
        <section>
            <h1>Users</h1>

            {status === 'loading' && <p>Loading users...</p>}
            {status === 'failed' && <p className={styles.error}>{error}</p>}

            {status === 'succeeded' && (
                <ul className={styles.list}>
                    {items.map((user) => (
                        <li key={user.id} className={styles.item}>
                            {user.avatar && (
                                <img className={styles.avatar} src={user.avatar} alt={user.name} />
                            )}
                            <div className={styles.info}>
                                <strong>{user.name}</strong>
                                <span className={styles.date}>
                                    Joined: {new Date(user.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}