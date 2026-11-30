export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div
        className="text-center"
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-5" />

        <h2 className="text-xl font-semibold text-gray-800">
          Loading...
        </h2>

        <p className="text-gray-500 mt-2">
          Please wait while we prepare your page.
        </p>
      </div>
    </main>
  );
}
