import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";

function statusColor(status: string) {
  if (status === "APPROVED") {
    return "bg-green-100 text-green-800";
  }

  if (status.includes("REJECTED")) {
    return "bg-red-100 text-red-800";
  }

  if (status === "FORWARDED_TO_DEAN") {
    return "bg-purple-100 text-purple-800";
  }

  return "bg-yellow-100 text-yellow-800";
}

export default async function ApplicationsPage() {
  const session = await auth();

  if (!session || session.user.role !== "STUDENT") {
    redirect("/login");
  }

  const student = await prisma.student.findUnique({
    where: {
      userId: session.user.id,
    },
    include: {
      applications: {
        orderBy: {
          submittedAt: "desc",
        },
      },
    },
  });

  if (!student) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 text-black">

      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-5">

          <Link
            href="/student/dashboard"
            className="text-blue-600 hover:underline"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="text-2xl font-bold mt-3">
            My Applications
          </h1>

          <p className="text-gray-600 mt-1">
            Track your submitted applications
          </p>

        </div>
      </header>

      <main className="container mx-auto px-4 py-8">

        <div className="bg-white rounded-lg shadow p-6">

          <h2 className="text-xl font-bold mb-5">
            Application History
          </h2>

          {student.applications.length === 0 ? (
            <p className="text-gray-600 py-8 text-center">
              No applications submitted yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-black">

                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left p-4">
                      Application No.
                    </th>

                    <th className="text-left p-4">
                      Submitted
                    </th>

                    <th className="text-left p-4">
                      Status
                    </th>

                    <th className="text-left p-4">
                      Marks
                    </th>

                    <th className="text-left p-4">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {student.applications.map((app) => (
                    <tr
                      key={app.id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="p-4 font-medium">
                        {app.applicationNo}
                      </td>

                      <td className="p-4">
                        {app.submittedAt.toLocaleDateString("en-IN")}
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor(app.status)}`}
                        >
                          {app.status.replace(/_/g, " ")}
                        </span>
                      </td>

                      <td className="p-4 font-semibold">
                        {app.totalMarks}/100
                      </td>

                      <td className="p-4">
                        <Link
                          href={`/student/application/${app.id}`}
                          className="text-blue-600 hover:underline"
                        >
                          View Details
                        </Link>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

      </main>

    </div>
  );
}