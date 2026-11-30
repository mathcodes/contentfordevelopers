import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center py-24 px-6 text-center">
      <p className="eyebrow gradientText mb-3">404</p>
      <h1 className="heading-1 mb-4">Page Not Found</h1>
      <p className="body text-slate-500 dark:text-slate-400 max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link href="/" className="btn-primary">
        Return Home
      </Link>
    </main>
  );
}
