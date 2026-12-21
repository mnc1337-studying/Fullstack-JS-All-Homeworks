import { useNavigate, useParams } from "react-router";
import { useGetCharacterQuery } from "../../api/rickAndMortyApi";
import styles from "./CharacterPage.module.scss";

export const CharacterPage = () => {
    const { id = "" } = useParams();
    const navigate = useNavigate();
    const { data: character, isLoading, isError } = useGetCharacterQuery(id);

    return (
        <section className={styles.page}>
            <button onClick={() => navigate(-1)}>Back</button>

            {isLoading && <p>Loading...</p>}
            {isError && <p>Character not found.</p>}

            {character && (
                <div className={styles.details}>
                    <img src={character.image} alt={character.name} />
                    <h1>{character.name}</h1>
                    <p>Status: {character.status}</p>
                    <p>Species: {character.species}</p>
                    <p>Gender: {character.gender}</p>
                    <p>Origin: {character.origin.name}</p>
                    <p>Location: {character.location.name}</p>
                    <p>Episodes: {character.episode.length}</p>
                </div>
            )}
        </section>
    );
};
