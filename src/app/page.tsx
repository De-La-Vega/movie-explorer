'use client';
import { useAppDispatch, useAppSelector } from '@/store';
import { useSearchMoviesQuery } from '@/store/moviesApi';
import { setSearchTerm, setLastQuery } from '@/store/slices/searchSlice';
import { SmallCard } from "@/components/movies/SmallCard";
import { SearchBar } from "@/components/movies/SearchBar";

export default function MoviesPage() {
    const dispatch = useAppDispatch();
    const { currentTerm, lastQuery } = useAppSelector((s) => s.search);

    const { data, isLoading, isFetching, isUninitialized } = useSearchMoviesQuery(lastQuery, {
        skip: !lastQuery,
    });

    const loading = isLoading || isFetching;
    const hasData = data && data.length > 0;

    const handleSearch = () => {
        const trimmed = currentTerm.trim();
        if (!trimmed || trimmed === lastQuery) return;
        dispatch(setLastQuery(trimmed));
    };

    return (
        <div className="container mx-auto">
            {/* Search */}
            <SearchBar
                loading={loading}
                value={currentTerm}
                onChange={(value) => dispatch(setSearchTerm(value))}
                onSubmit={handleSearch}
            />

            {/* No results */}
            {!isUninitialized && !loading && (!data || !hasData) && (
                <p className="text-center mt-10 text-muted-foreground">No movies found</p>
            )}

            {/* Movie grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
                {data?.map((movie) => <SmallCard key={movie.id} movie={movie} />)}
            </div>
        </div>
    );
}
