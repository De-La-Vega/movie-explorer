import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { rawListResponseSchema, rawMovieDetailsSchema } from '@/shared/schemas';
import { MovieListItem, MovieDetails } from '@/shared/types';
import { mapMovieListItem, mapMovieDetails } from '@/shared/mappers';

export const moviesApi = createApi({
    reducerPath: 'moviesApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://imdb.iamidiotareyoutoo.com/',
    }),
    endpoints: (builder) => ({
        searchMovies: builder.query<MovieListItem[], string>({
            query: (query) => `search?q=${encodeURIComponent(query)}`,
            transformResponse: (response: unknown): MovieListItem[] => {
                const parsed = rawListResponseSchema.safeParse(response);
                if (!parsed.success || !parsed.data.ok) return [];
                return parsed.data.description.map(mapMovieListItem).sort((a, b) => (b.year || 0) - (a.year || 0));
            },
        }),

        getMovieById: builder.query<MovieDetails | null, string>({
            query: (id) => `search?tt=${id}`,
            transformResponse: (response: unknown): MovieDetails | null => {
                const parsed = rawMovieDetailsSchema.safeParse(response);
                if (!parsed.success || !parsed.data.ok) return null;
                return mapMovieDetails(parsed.data);
            },
        }),
    }),
});

export const { useSearchMoviesQuery, useGetMovieByIdQuery } = moviesApi;
