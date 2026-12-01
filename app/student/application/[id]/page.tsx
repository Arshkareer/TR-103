import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";

export default async function ApplicationDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const session = await auth();

  if (!session || session.user.role !== "STUDENT") {
    redirect("/login");
  }

  const { id } = await params;

  const application = await prisma.application.findFirst({
    where: {
      id: id,
      student: {
        userId: session.user.id,
      },
    },
    include: {
      student: {
        include: {
          user: {
            select: {
              name: true,
            },
          },
        },
      },
      mentor: {
        include: {
          user: {
            select: {
              name: true,
            },
          },
        },
      },
      statusHistory: {
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  if (!application) {
    notFound();
  }

  const marks = [
    {
      section: "Section A - Conduct",
      awarded: application.sectionAMarks,
      maximum: 10,
    },
    {
      section: "Sections B & C - Activities",
      awarded: application.sectionBCMarks,
      maximum: 60,
    },
    {
      section: "Section D - Continuous Evaluation",
      awarded: application.sectionDMarks ?? 0,
      maximum: 15,
    },
    {
      section: "Section E - Aptitude / Competitive",
      awarded: application.sectionEMarks ?? 0,
      maximum: 15,
    },
  ];

  const activities = [
    ["Hackathons", application.hackathons],
    ["Projects", application.projectDetails],
    ["Publications", application.publications],
    ["Technical Activities", application.technicalActivities],
    ["Online Courses", application.onlineCourses],
    ["Startups", application.startups],
    ["Memberships", application.memberships],
    ["Other Co-Curricular", application.otherCoCurricular],
    ["Sports", application.sports],
    ["Cultural Activities", application.cultural],
    ["NCC", application.nccData],
    ["NSS", application.nss],
    ["SDG", application.sdg],
    ["SAGY", application.sagy],
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-black">

      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-5">

          <Link
            href="/student/applications"
            className="text-blue-600 hover:underline"
          >
            ← Back to Applications
          </Link>

          <h1 className="text-2xl font-bold mt-3">
            Application Details
          </h1>

          <p className="text-gray-600">
            {application.applicationNo}
          </p>

        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">

        {/* Application Summary */}

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white shadow rounded-lg p-6">
            <p className="text-gray-600">
              Application Status
            </p>

            <p className="text-xl font-bold mt-2">
              {application.status.replace(/_/g, " ")}
            </p>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <p className="text-gray-600">
              Total Marks
            </p>

            <p className="text-3xl font-bold text-blue-600 mt-2">
              {application.totalMarks}/100
            </p>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <p className="text-gray-600">
              Submitted On
            </p>

            <p className="text-xl font-bold mt-2">
              {application.submittedAt.toLocaleDateString("en-IN")}
            </p>
          </div>

        </div>

        {/* Student Information */}

        <section className="bg-white shadow rounded-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Student Information
          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            <p>
              <strong>Name:</strong>{" "}
              {application.student.user.name}
            </p>

            <p>
              <strong>URN:</strong>{" "}
              {application.student.urn}
            </p>

            <p>
              <strong>CRN:</strong>{" "}
              {application.student.crn}
            </p>

            <p>
              <strong>Branch:</strong>{" "}
              {application.branch}
            </p>

            <p>
              <strong>Semester:</strong>{" "}
              {application.semester}
            </p>

            <p>
              <strong>Section:</strong>{" "}
              {application.section}
            </p>

            <p>
              <strong>Academic Year:</strong>{" "}
              {application.academicYear}
            </p>

            <p>
              <strong>Mentor:</strong>{" "}
              {application.mentor.user.name}
            </p>

          </div>

        </section>

        {/* Marks Breakdown */}

        <section className="bg-white shadow rounded-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Marks Breakdown
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full text-black">

              <thead>
                <tr className="border-b border-gray-300">

                  <th className="text-left p-3">
                    Section
                  </th>

                  <th className="text-left p-3">
                    Awarded Marks
                  </th>

                  <th className="text-left p-3">
                    Maximum Marks
                  </th>

                </tr>
              </thead>

              <tbody>

                {marks.map((mark) => (
                  <tr
                    key={mark.section}
                    className="border-b border-gray-200"
                  >
                    <td className="p-3">
                      {mark.section}
                    </td>

                    <td className="p-3">
                      {mark.awarded}
                    </td>

                    <td className="p-3">
                      {mark.maximum}
                    </td>
                  </tr>
                ))}

                <tr className="bg-blue-50 font-bold">

                  <td className="p-3">
                    Total
                  </td>

                  <td className="p-3">
                    {application.totalMarks}
                  </td>

                  <td className="p-3">
                    100
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </section>

        {/* Submitted Achievements */}

        <section className="bg-white shadow rounded-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Submitted Achievements
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            {activities.map(([title, value]) => (
              <div
                key={String(title)}
                className="border border-gray-200 rounded-lg p-4"
              >
                <h3 className="font-semibold mb-2">
                  {String(title)}
                </h3>

                {value === null ||
                value === "" ||
                (Array.isArray(value) && value.length === 0) ? (

                  <p className="text-gray-500 text-sm">
                    No activity submitted
                  </p>

                ) : (

                  <pre className="text-sm text-black whitespace-pre-wrap break-words">
                    {typeof value === "string"
                      ? value
                      : JSON.stringify(value, null, 2)}
                  </pre>

                )}

              </div>
            ))}

          </div>

        </section>

        {/* Review Comments */}

        <section className="bg-white shadow rounded-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Evaluation Feedback
          </h2>

          <div className="space-y-5">

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold">
                Mentor Comments
              </h3>

              <p className="mt-2">
                {application.mentorComments ||
                  "No comments provided"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold">
                Section D Feedback
              </h3>

              <p className="mt-2">
                {application.sectionDComments ||
                  "No comments provided"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold">
                Section E Feedback
              </h3>

              <p className="mt-2">
                {application.sectionEComments ||
                  "No comments provided"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold">
                Dean Comments
              </h3>

              <p className="mt-2">
                {application.deanComments ||
                  "No comments provided"}
              </p>
            </div>

          </div>

        </section>

        {/* Application Status History */}

        <section className="bg-white shadow rounded-lg p-6">

          <h2 className="text-xl font-bold mb-6">
            Application Tracking History
          </h2>

          {application.statusHistory.length === 0 ? (

            <p className="text-gray-600">
              No status history available.
            </p>

          ) : (

            <div className="border-l-2 border-blue-500 ml-2 pl-6 space-y-6">

              {application.statusHistory.map((history) => (

                <div key={history.id} className="relative">

                  <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-blue-600 border-2 border-white" />

                  <h3 className="font-semibold text-blue-700">
                    {history.status.replace(/_/g, " ")}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {history.createdAt.toLocaleString("en-IN")}
                  </p>

                  {history.comments && (
                    <p className="mt-2 text-black">
                      {history.comments}
                    </p>
                  )}

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}