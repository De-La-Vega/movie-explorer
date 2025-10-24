export function formatNumberK(num: number): string {
    if (num < 1000) return num.toString();
    if (num < 1_000_000) return Math.floor(num / 100) / 10 + 'K';
    if (num < 1_000_000_000) return Math.floor(num / 100_000) / 10 + 'M';
    if (num < 1_000_000_000_000) return Math.floor(num / 100_000_000) / 10 + 'B';
    return Math.floor(num / 100_000_000_000) / 10 + 'T';
}
