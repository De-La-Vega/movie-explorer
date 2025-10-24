"use client";
import Link from "next/link";

export function Header() {
    return (
        <header className="border-b">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link href="/" className="text-xl font-semibold">
                    🎬 Movie Explorer
                </Link>
            </div>
        </header>
    );
}
