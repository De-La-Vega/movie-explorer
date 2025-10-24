import { Search } from "lucide-react"
import { Button } from "@/components/ui/button";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group"

interface Props {
    loading: boolean;
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

export function SearchBar({ loading, value, onChange, onSubmit }: Props) {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            onSubmit();
        }
    };

    return (
        <div className="flex gap-2 mb-6">
            <InputGroup>
                <InputGroupInput
                    placeholder="Search movies..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <InputGroupAddon>
                    <Search />
                </InputGroupAddon>
            </InputGroup>
            <Button onClick={onSubmit} disabled={loading}>
                {loading ? "Searching..." : "Search"}
            </Button>
        </div>
    );
}
