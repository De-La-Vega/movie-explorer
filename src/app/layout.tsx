import type { Metadata } from "next";
import { ReduxProvider } from '@/providers/ReduxProvider';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
    title: "Movie Explorer",
    description: "Created by Vitaliy Kirenkov",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-grow container mx-auto px-4 py-6">
                    <ReduxProvider>{children}</ReduxProvider>
                </main>
                <Footer />
            </body>
        </html>
    );
}
