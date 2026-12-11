import { useFetch } from "../../hooks/useFetch";
import styles from "./Users.module.scss";
import { ExtendedLink } from "../../components/ExtendedLink/ExtendedLink";
import { Title } from "../../components/Title/Title";
import { Loading } from "../../components/Loading/Loading";
import { FetchError } from "../../components/FetchError/FetchError";

export const Users = () => {
    const { data, isLoading, error } = useFetch("https://6ad75f9395e98f36aef25cbb.mockapi.io/users");

    return (
        <div>
            <Title>Users</Title>
            {isLoading && <Loading />}
            {error && <FetchError />}
            {(!isLoading && !error) && (
                <ul className={styles.users}>
                    {data.map(user => {
                        return <li key={user.id} className={styles.user}>
                            <img src={user.avatar} alt={user.name} />
                            <h2>{user.name}</h2>
                            <p>Logged in at: {user.createdAt}</p>
                        </li>;
                    })}
                </ul>
            )}
            <ExtendedLink to="/">Return to main page</ExtendedLink>
        </div>
    );
};