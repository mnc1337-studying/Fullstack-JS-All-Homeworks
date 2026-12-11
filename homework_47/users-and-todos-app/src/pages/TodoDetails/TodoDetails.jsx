import { useParams } from "react-router";
import { useFetch } from "../../hooks/useFetch";
import styles from "./TodoDetails.module.scss";
import { ExtendedLink } from "../../components/ExtendedLink/ExtendedLink";
import { Title } from "../../components/Title/Title";
import { Loading } from "../../components/Loading/Loading";
import { FetchError } from "../../components/FetchError/FetchError";

export const TodoDetails = () => {
    const { id } = useParams();
    const { data, isLoading, error } = useFetch(`https://6ad75f9395e98f36aef25cbb.mockapi.io/todos/${id}`);

    return (
        <div className={styles.todoContainer}>
            <Title>Todo with ID {id}</Title>
            {isLoading && <Loading />}
            {error && <FetchError />}
            {(!isLoading && !error) && (
                <div className={`${styles.todo} ${data.finished ? styles.finished : styles.notFinished}`}>
                    <h2>{data.title}</h2>
                    <p>Created at: {data.creation_day}</p>
                    <span>{data.finished ? "Finished" : "Not finished"}</span>
                </div>
            )}
            <ExtendedLink to="/">Return to main page</ExtendedLink>
        </div>
    );
};