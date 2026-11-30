import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-10 text-center max-w-lg w-full">
        <h1 className="text-7xl font-bold text-blue-600">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-gray-900 mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-600 mt-3 mb-8">
          The page you are looking for does not exist
          or may have been moved.
        </p>

        <Link
          href="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Return to Home
        </Link>
      </div>
    </main>
  );
}
