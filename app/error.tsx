"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-lg text-center">
        <div className="text-5xl text-red-600 mb-4">
          !
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          Something Went Wrong
        </h1>

        <p className="text-gray-600 mt-4">
          An unexpected error occurred while processing
          your request. Please try again.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <button
            onClick={reset}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>

          <Link
            href="/"
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-100"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
