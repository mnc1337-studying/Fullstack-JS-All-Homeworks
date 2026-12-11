import { useParams } from "react-router";
import { useFetch } from "../../hooks/useFetch";
import styles from "./UserDetails.module.scss";
import { ExtendedLink } from "../../components/ExtendedLink/ExtendedLink";
import { Title } from "../../components/Title/Title";
import { Loading } from "../../components/Loading/Loading";
import { FetchError } from "../../components/FetchError/FetchError";

export const UserDetails = () => {
    const { id } = useParams();
    const { data, isLoading, error } = useFetch(`https://6ad75f9395e98f36aef25cbb.mockapi.io/users/${id}`);


    return (
        <div>
            <Title>User with ID {id}</Title>
            {isLoading && <Loading />}
            {error && <FetchError />}
            {(!isLoading && !error) && (
                <div className={styles.user}>
                    <img src={data.avatar} alt={data.name} />
                    <h2>{data.name}</h2>
                    <p>Logged in at: {data.createdAt}</p>
                </div>
            )}
            <ExtendedLink to="/">Return to main page</ExtendedLink>
        </div>
    );
};