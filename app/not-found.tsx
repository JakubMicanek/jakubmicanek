import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
            <h1 className="text-6xl font-bold">404</h1>
            <p className="text-lg text-gray-500">Page not found.</p>
            <Link
                href="/"
                className="rounded-md bg-black px-4 py-2 text-white hover:bg-gray-800"
            >
                Back to home
            </Link>
        </main>
    );
}