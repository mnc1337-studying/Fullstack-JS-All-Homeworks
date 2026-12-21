import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Character, Characters } from "../types/models";

export const rickAndMortyApi = createApi({
    reducerPath: "rickAndMortyApi",
    baseQuery: fetchBaseQuery({ baseUrl: "https://rickandmortyapi.com/api/" }),
    endpoints: (builder) => ({
        getCharacters: builder.query<Characters, { page: number; name: string }>({
            query: ({ page, name }) => ({
                url: "character",
                params: { page, name: name || undefined },
            }),
        }),
        getCharacter: builder.query<Character, string>({
            query: (id) => `character/${id}`,
        }),
    }),
});

export const { useGetCharactersQuery, useGetCharacterQuery } = rickAndMortyApi;
