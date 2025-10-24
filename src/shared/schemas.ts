import { z } from 'zod';

export const rawMovieListItemSchema = z.object({
    '#TITLE': z.string(),
    '#YEAR': z.number().optional(),
    '#IMDB_ID': z.string(),
    '#RANK': z.number().optional(),
    '#ACTORS': z.string().optional(),
    '#AKA': z.string().optional(),
    '#IMDB_URL': z.string().optional(),
    '#IMG_POSTER': z.string().optional(),
});

export const rawListResponseSchema = z.object({
    ok: z.boolean(),
    description: z.array(rawMovieListItemSchema),
    error_code: z.number().optional(),
});

export const rawMovieDetailsSchema = z.object({
    ok: z.boolean(),
    short: z.record(z.any(), z.any()).optional(), // dirty object
    imdbId: z.string().optional(),
    error_code: z.number().optional(),
});
