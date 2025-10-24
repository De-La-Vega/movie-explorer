export function Footer() {
    return (
        <footer className="border-t bg-card text-center text-sm py-4 text-muted-foreground">
            © {new Date().getFullYear()} Movie Explorer. All rights reserved.
        </footer>
    );
}
