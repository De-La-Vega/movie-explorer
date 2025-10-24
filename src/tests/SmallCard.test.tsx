import { ReactNode, ImgHTMLAttributes } from "react";
import { render, screen } from "@testing-library/react";
import { SmallCard } from "@/components/movies/SmallCard";
import { MovieListItem } from "@/shared/types";

/* eslint-disable @next/next/no-img-element */
vi.mock("next/image", () => ({
    __esModule: true,
    default: (props: ImgHTMLAttributes<HTMLImageElement>) => (
        <img {...props} alt={props.alt ?? "mocked image"} />
    ),
}));
/* eslint-enable @next/next/no-img-element */

vi.mock("next/link", () => ({
    __esModule: true,
    default: ({
        href,
        children,
        ...rest
    }: {
        href: string;
        children: ReactNode;
    } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
        <a href={href} {...rest}>
            {children}
        </a>
    ),
}));

describe("SmallCard", () => {
    const mockMovie: MovieListItem = {
        id: "tt123456",
        title: "The Matrix",
        year: 1999,
        poster: "https://example.com/poster.jpg",
        actors: "Keanu Reeves, Carrie-Anne Moss",
    };

    it("renders movie info correctly", () => {
        render(<SmallCard movie={mockMovie} />);

        expect(screen.getByText("The Matrix")).toBeInTheDocument();
        expect(screen.getByText("Keanu Reeves, Carrie-Anne Moss")).toBeInTheDocument();
        expect(screen.getByText("1999")).toBeInTheDocument();
    });

    it("renders poster image if provided", () => {
        render(<SmallCard movie={mockMovie} />);
        const img = screen.getByRole("img");
        expect(img).toHaveAttribute("src", mockMovie.poster);
        expect(img).toHaveAttribute("alt", "The Matrix");
    });

    it("does not render image if poster is missing", () => {
        const movieWithoutPoster = { ...mockMovie, poster: undefined };
        render(<SmallCard movie={movieWithoutPoster} />);
        expect(screen.queryByRole("img")).toBeNull();
    });

    it("wraps content in link with correct href", () => {
        render(<SmallCard movie={mockMovie} />);
        const link = screen.getByRole("link");
        expect(link).toHaveAttribute("href", `/details/${mockMovie.id}`);
    });
});
