import Link from 'next/link';
import './globals.css';

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto flex min-h-[60vh] max-w-[720px] flex-col justify-center gap-4 px-6">
          <h1 className="text-3xl font-semibold">Page not found</h1>
          <p className="text-muted">This page does not exist.</p>
          <Link href="/en" className="text-accent underline underline-offset-4">
            Back to home
          </Link>
        </main>
      </body>
    </html>
  );
}
