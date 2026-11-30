import Link from "next/link";

const statuses = [
  {
    name: "Pending",
    description: "Application is awaiting further processing.",
    color: "bg-gray-100 text-gray-800",
  },
  {
    name: "Submitted",
    description: "Application has been submitted successfully.",
    color: "bg-blue-100 text-blue-800",
  },
  {
    name: "Under Review",
    description: "Application is being evaluated.",
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    name: "Changes Requested",
    description: "Corrections or additional information are required.",
    color: "bg-orange-100 text-orange-800",
  },
  {
    name: "Forwarded to Dean",
    description: "Application has been forwarded for final evaluation.",
    color: "bg-purple-100 text-purple-800",
  },
  {
    name: "Approved",
    description: "Application has received approval.",
    color: "bg-green-100 text-green-800",
  },
  {
    name: "Rejected",
    description: "Application has not been accepted.",
    color: "bg-red-100 text-red-800",
  },
  {
    name: "Rejected by Mentor",
    description: "Application was rejected during mentor evaluation.",
    color: "bg-red-100 text-red-800",
  },
  {
    name: "Rejected by Dean",
    description: "Application was rejected during final evaluation.",
    color: "bg-red-100 text-red-800",
  },
];

export default function ApplicationGuide() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="text-blue-600 hover:underline"
        >
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mt-6">
          Application Status Guide
        </h1>

        <p className="text-gray-600 mt-3 mb-8">
          Understand the different stages of application
          submission and evaluation.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {statuses.map((status) => (
            <article
              key={status.name}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
            >
              <span
                className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${status.color}`}
              >
                {status.name}
              </span>

              <p className="text-gray-600 mt-4">
                {status.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
