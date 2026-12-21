import { useEffect, useState, type ChangeEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { useGetCharactersQuery } from "../../api/rickAndMortyApi";
import { useDebounce } from "../../hooks/useDebounce";
import styles from "./CharactersPage.module.scss";

export const CharactersPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const name = searchParams.get("name") ?? "";

    const [input, setInput] = useState(name);
    const debouncedInput = useDebounce(input);

    useEffect(() => {
        if (debouncedInput !== name) {
            setSearchParams({ name: debouncedInput }, { replace: true });
        }
    }, [debouncedInput, name, setSearchParams]);

    const { data, isLoading, isError } = useGetCharactersQuery({ page, name });

    const goToPage = (newPage: number) => {
        setSearchParams({ name, page: String(newPage) });
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    return (
        <section>
            <h1 className={styles.title}>Rick and Morty characters</h1>

            <input
                type="search"
                aria-label="Search characters by name"
                className={styles.search}
                placeholder="Search by name..."
                value={input}
                onChange={handleInputChange}
            />

            {isLoading && <p>Loading...</p>}
            {isError && <p>No characters found.</p>}

            {!isError && data && (
                <>
                    <ul className={styles.grid}>
                        {data.results.map((character) => (
                            <li key={character.id}>
                                <Link to={`/character/${character.id}`} className={styles.card}>
                                    <img src={character.image} alt={character.name} />
                                    <span>{character.name}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className={styles.pagination}>
                        <button
                            disabled={!data.info.prev}
                            onClick={() => goToPage(page - 1)}
                        >
                            Prev
                        </button>
                        <span>
                            {page} / {data.info.pages}
                        </span>
                        <button
                            disabled={!data.info.next}
                            onClick={() => goToPage(page + 1)}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </section>
    );
};
