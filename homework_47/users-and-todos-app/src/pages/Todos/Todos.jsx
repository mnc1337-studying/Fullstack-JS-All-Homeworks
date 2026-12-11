import { useFetch } from "../../hooks/useFetch";
import styles from "./Todos.module.scss";
import { ExtendedLink } from "../../components/ExtendedLink/ExtendedLink";
import { Title } from "../../components/Title/Title";
import { Loading } from "../../components/Loading/Loading";
import { FetchError } from "../../components/FetchError/FetchError";

export const Todos = () => {
    const { data, isLoading, error } = useFetch("https://6ad75f9395e98f36aef25cbb.mockapi.io/todos");

    return (
        <div>
            <Title>Todos</Title>
            {isLoading && <Loading />}
            {error && <FetchError />}
            {(!isLoading && !error) && (
                <ul className={styles.todos}>
                    {data.map(todo => {
                        return <li key={todo.id} className={`${styles.todo} ${todo.finished ? styles.finished : styles.notFinished}`}>
                            <h2>{todo.title}</h2>
                            <p>Created at: {todo.creation_day}</p>
                            <span>{todo.finished ? "Finished" : "Not finished"}</span>
                        </li>;
                    })}
                </ul>
            )}
            <ExtendedLink to="/">Return to main page</ExtendedLink>
        </div>
    );
};