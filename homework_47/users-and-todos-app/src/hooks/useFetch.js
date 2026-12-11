import { useState, useEffect } from "react";

export const useFetch = (url) => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getData = async () => {
            try {
                setError(null);
                setIsLoading(true);
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response is not successful. Status code: ${response.status} (${response.statusText})`);
                }

                const data = await response.json();
                setData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }

        getData()
    }, [url]);

    return { data, isLoading, error };
};