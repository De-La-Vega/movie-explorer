import Image from "next/image";
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { MovieListItem } from '@/shared/types';

interface Props {
    movie: MovieListItem;
}

export function SmallCard({ movie }: Props) {
    return (
        <Link key={movie.id} href={`/details/${movie.id}`} className="group relative">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                {movie.poster && (
                    <div className="relative w-full h-64">
                        <Image
                            src={movie.poster}
                            alt={movie.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                    </div>
                )}
                <CardContent className="p-4">
                    <CardDescription className="text-sm text-muted-foreground mb-1">
                        {movie.actors}
                    </CardDescription>
                    <CardTitle className="text-lg font-semibold group-hover:text-primary">
                        {movie.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">
                        {movie.year}
                    </CardDescription>
                </CardContent>
            </Card>
        </Link>
    );
}
