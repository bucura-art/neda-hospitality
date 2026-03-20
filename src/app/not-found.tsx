import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex-grow flex items-center justify-center bg-white">
      <div className="container mx-auto px-4 text-center py-20">
        <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-slate-700 mb-4">Page Not Found</h2>
        <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </main>
  );
}
