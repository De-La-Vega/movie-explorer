import { z } from 'zod';
import { decode } from "he";

import { rawMovieListItemSchema, rawMovieDetailsSchema } from './schemas';
import { MovieListItem, MovieDetails } from './types';

export const mapMovieListItem = (raw: z.infer<typeof rawMovieListItemSchema>): MovieListItem => ({
    id: raw['#IMDB_ID'],
    title: raw['#TITLE'],
    year: raw['#YEAR'],
    poster: raw['#IMG_POSTER'],
    actors: raw['#ACTORS'],
    rank: raw['#RANK'],
});

export const mapMovieDetails = (raw: z.infer<typeof rawMovieDetailsSchema>): MovieDetails | null => {
    if (!raw.short) return null;
    const s = raw.short;

    return {
        id: raw.imdbId || '',
        title: decode(s.name),
        poster: s.image,
        description: s.description,
        rating: s.aggregateRating?.ratingValue,
        ratingCount: s.aggregateRating?.ratingCount,
        contentRating: s.contentRating,
        genres: s.genre,
        releaseDate: s.datePublished,
        trailerUrl: s.trailer?.url,
        duration: s.duration,
    };
};
