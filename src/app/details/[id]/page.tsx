'use client';
import { useParams, useRouter } from 'next/navigation';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { useGetMovieByIdQuery } from '@/store/moviesApi';
import { useAppDispatch, useAppSelector } from '@/store';
import { addToWatchlist, removeFromWatchlist } from '@/store/slices/watchlistSlice';
import { formatNumberK } from '@/lib/formatNumber';

export default function MovieDetailPage() {
    const dispatch = useAppDispatch();
    const { id } = useParams();
    const router = useRouter();
    const movieId = String(id);
    const { data: movie, isLoading } = useGetMovieByIdQuery(movieId);
    const watchlist = useAppSelector((state) => state.watchlist.ids);

    if (isLoading || !movie) {
        return (
            <div className="flex justify-center py-2">
                <Spinner className="size-8" />
            </div>
        );
    }

    const inWatchlist = watchlist.includes(movieId);

    return (
        <div className="max-w-2xl mx-auto">
            {/* Back button */}
            <Button
                variant="ghost"
                onClick={() => router.push('/')}
                className="mb-4"
            >
                ← Back
            </Button>

            {/* Movie card */}
            <Card className="overflow-hidden">
                {movie.poster && (
                    <div className="relative w-full h-96">
                        <Image
                            src={movie.poster}
                            alt={movie.title}
                            fill
                            className="object-contain"
                            sizes="100vw"
                        />
                    </div>
                )}

                <div className="p-6">
                    <h1 className="text-2xl font-bold mb-2">{movie.title}</h1>
                    {movie?.genres?.length && (
                        <div className="mb-4 flex w-full flex-wrap gap-2">
                            {movie.genres.map((item) => <Badge variant="secondary" key={item}>{item}</Badge>)}
                        </div>
                    )}
                    {movie.description && (
                        <div className="mb-4 text-muted-foreground">{movie.description}</div>
                    )}
                    {movie.releaseDate && (
                        <div className="text-sm text-muted-foreground">
                            Release: {new Date(movie.releaseDate).toLocaleDateString()}
                        </div>
                    )}
                    {movie.rating && (
                        <div className="text-sm text-muted-foreground flex w-full flex-wrap gap-2 items-center">
                            <span>Rating: ⭐ {movie.rating}/10</span>
                            {movie.ratingCount && <span className="text-xs">({formatNumberK(movie.ratingCount)})</span>}
                        </div>
                    )}

                    {/* Watchlist button */}
                    <Button
                        variant={inWatchlist ? 'secondary' : 'default'}
                        onClick={() =>
                            inWatchlist
                                ? dispatch(removeFromWatchlist(movieId))
                                : dispatch(addToWatchlist(movieId))
                        }
                        className="mt-4 w-full"
                    >
                        {inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
                    </Button>
                </div>
            </Card>
        </div>
    );
}
