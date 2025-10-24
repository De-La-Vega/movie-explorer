import { describe, it, expect } from "vitest";
import { formatNumberK } from "@/lib/formatNumber";

describe("formatNumberK", () => {
    it("returns number as string if less than 1000", () => {
        expect(formatNumberK(0)).toBe("0");
        expect(formatNumberK(5)).toBe("5");
        expect(formatNumberK(999)).toBe("999");
    });

    it("formats thousands with K", () => {
        expect(formatNumberK(1000)).toBe("1K");
        expect(formatNumberK(1500)).toBe("1.5K");
        expect(formatNumberK(999_999)).toBe("999.9K");
    });

    it("formats millions with M", () => {
        expect(formatNumberK(1_000_000)).toBe("1M");
        expect(formatNumberK(25_400_000)).toBe("25.4M");
        expect(formatNumberK(999_999_999)).toBe("999.9M");
    });

    it("formats billions with B", () => {
        expect(formatNumberK(1_000_000_000)).toBe("1B");
        expect(formatNumberK(5_430_000_000)).toBe("5.4B");
        expect(formatNumberK(999_999_999_999)).toBe("999.9B");
    });

    it("formats trillions with T", () => {
        expect(formatNumberK(1_000_000_000_000)).toBe("1T");
        expect(formatNumberK(2_500_000_000_000)).toBe("2.5T");
    });

    it("removes unnecessary .0", () => {
        expect(formatNumberK(1_000)).toBe("1K");
        expect(formatNumberK(2_000_000)).toBe("2M");
        expect(formatNumberK(3_000_000_000)).toBe("3B");
    });
});
