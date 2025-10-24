export interface MovieListItem {
    id: string;
    title: string;
    year?: number;
    poster?: string;
    actors?: string;
    rank?: number;
}

export interface MovieDetails extends MovieListItem {
    description?: string;
    rating?: number;
    ratingCount?: number;
    contentRating?: string;
    genres?: string[];
    releaseDate?: string;
    trailerUrl?: string;
    duration?: string;
}
