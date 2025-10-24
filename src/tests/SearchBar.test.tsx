import { render, screen, fireEvent } from "@testing-library/react";
import { SearchBar } from "@/components/movies/SearchBar";

describe("SearchBar", () => {
    const mockOnChange = vi.fn();
    const mockOnSubmit = vi.fn();

    beforeEach(() => {
        mockOnChange.mockClear();
        mockOnSubmit.mockClear();
    });

    test("renders input, button, and icon", () => {
        render(
            <SearchBar
                loading={false}
                value=""
                onChange={mockOnChange}
                onSubmit={mockOnSubmit}
            />
        );

        expect(screen.getByPlaceholderText(/search movies/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /search/i })).toBeInTheDocument();
    });

    test("calls onChange when typing", () => {
        render(
            <SearchBar
                loading={false}
                value=""
                onChange={mockOnChange}
                onSubmit={mockOnSubmit}
            />
        );

        const input = screen.getByPlaceholderText(/search movies/i);
        fireEvent.change(input, { target: { value: "Matrix" } });

        expect(mockOnChange).toHaveBeenCalledWith("Matrix");
    });

    test("calls onSubmit when button clicked", () => {
        render(
            <SearchBar
                loading={false}
                value="Matrix"
                onChange={mockOnChange}
                onSubmit={mockOnSubmit}
            />
        );

        const button = screen.getByRole("button", { name: /search/i });
        fireEvent.click(button);

        expect(mockOnSubmit).toHaveBeenCalled();
    });

    test("calls onSubmit when pressing Enter", () => {
        render(
            <SearchBar
                loading={false}
                value="Matrix"
                onChange={mockOnChange}
                onSubmit={mockOnSubmit}
            />
        );

        const input = screen.getByPlaceholderText(/search movies/i);
        fireEvent.keyDown(input, { key: "Enter" });

        expect(mockOnSubmit).toHaveBeenCalled();
    });

    test("disables button when loading", () => {
        render(
            <SearchBar
                loading={true}
                value=""
                onChange={mockOnChange}
                onSubmit={mockOnSubmit}
            />
        );

        const button = screen.getByRole("button", { name: /searching/i });
        expect(button).toBeDisabled();
    });
});
