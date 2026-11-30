"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function DeanReviewClient({ application, session }: { application: any; session: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [deanComments, setDeanComments] = useState("")

  // Group certificates by category
  const sectionA = application.certificates.filter((cert: any) => cert.category === "SECTION_A")
  const sectionB = application.certificates.filter((cert: any) => cert.category === "SECTION_B")
  const sectionC = application.certificates.filter((cert: any) => cert.category === "SECTION_C")
  const sectionD = application.certificates.find((cert: any) => cert.category === "SECTION_D")
  const sectionE = application.certificates.find((cert: any) => cert.category === "SECTION_E")

  // Calculate marks breakdown
  const sectionAMarks = sectionA.reduce((sum: number, cert: any) => sum + cert.marksAwarded, 0)
  const sectionBMarks = sectionB.reduce((sum: number, cert: any) => sum + cert.marksAwarded, 0)
  const sectionCMarks = sectionC.reduce((sum: number, cert: any) => sum + cert.marksAwarded, 0)
  const sectionDMarks = sectionD?.marksAwarded || 0
  const sectionEMarks = sectionE?.marksAwarded || 0
  const totalMarks = application.totalMarks

  const handleFinalApprove = async () => {
    if (!deanComments.trim()) {
      setError("Please provide comments for final approval")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch(`/api/applications/${application.id}/dean-review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "APPROVED",
          deanComments,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert(`Application Finally Approved!\n\nStudent: ${application.student.user.name}\nTotal Marks: ${totalMarks}/100\n\nThe student will be notified.`)
        router.push("/dean/dashboard")
        router.refresh()
      } else {
        setError(data.error || "Failed to approve application")
      }
    } catch (err) {
      console.error("Approval error:", err)
      setError("An error occurred while approving")
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async () => {
    if (!deanComments.trim()) {
      setError("Please provide comments for rejection")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch(`/api/applications/${application.id}/dean-review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "REJECTED_BY_DEAN",
          deanComments,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert("Application Rejected by Dean\n\nThe student and mentor will be notified with your feedback.")
        router.push("/dean/dashboard")
        router.refresh()
      } else {
        setError(data.error || "Failed to reject application")
      }
    } catch (err) {
      console.error("Rejection error:", err)
      setError("An error occurred while rejecting")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Final Review - Dean Approval
              </h1>
              <p className="text-sm text-gray-600">
                {application.student.user.name} (URN: {application.student.user.urn})
              </p>
              <p className="text-xs text-gray-500" suppressHydrationWarning>
                Application No: {application.applicationNo} | Submitted: {new Date(application.submittedAt).toLocaleDateString()} | 
                Mentor: {application.mentor.user.name}
              </p>
            </div>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              ← Back
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Total Marks Summary - Prominent Display */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Total Marks Awarded</h2>
            <p className="text-6xl font-bold mb-4">{totalMarks}/100</p>
            <div className="grid grid-cols-5 gap-4 mt-6">
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-sm opacity-90">Section A</p>
                <p className="text-2xl font-bold">{sectionAMarks}/10</p>
                <p className="text-xs opacity-75">Conduct</p>
              </div>
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-sm opacity-90">Section B</p>
                <p className="text-2xl font-bold">{sectionBMarks}/35</p>
                <p className="text-xs opacity-75">Co-Curricular</p>
              </div>
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-sm opacity-90">Section C</p>
                <p className="text-2xl font-bold">{sectionCMarks}/25</p>
                <p className="text-xs opacity-75">Extra-Curricular</p>
              </div>
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-sm opacity-90">Section D</p>
                <p className="text-2xl font-bold">{sectionDMarks}/15</p>
                <p className="text-xs opacity-75">Attendance</p>
              </div>
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-sm opacity-90">Section E</p>
                <p className="text-2xl font-bold">{sectionEMarks}/15</p>
                <p className="text-xs opacity-75">Aptitude</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mentor's Review Summary */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900">Mentor's Review</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Reviewed By</p>
              <p className="font-semibold">{application.mentor.user.name}</p>
              <p className="text-xs text-gray-500">{application.mentor.user.urn}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Review Date</p>
              <p className="font-semibold" suppressHydrationWarning>
                {application.mentorReviewedAt 
                  ? new Date(application.mentorReviewedAt).toLocaleDateString() 
                  : "N/A"}
              </p>
            </div>
          </div>
          {application.mentorComments && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-blue-900 mb-1">Mentor's Comments:</p>
              <p className="text-sm text-gray-700">{application.mentorComments}</p>
            </div>
          )}
        </div>

        {/* Section A: Conduct */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900">
            Section A: Conduct ({sectionAMarks}/10 marks)
          </h2>
          {sectionA.map((cert: any) => {
            const conductData = JSON.parse(cert.description)
            return (
              <div key={cert.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm">
                      <strong>UMC (Unfair Means Case):</strong>{" "}
                      <span className={conductData.umc ? "text-red-600 font-semibold" : "text-green-600 font-semibold"}>
                        {conductData.umc ? "Yes ❌" : "No ✅"}
                      </span>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm">
                      <strong>Misconduct:</strong>{" "}
                      <span className={conductData.misconduct ? "text-red-600 font-semibold" : "text-green-600 font-semibold"}>
                        {conductData.misconduct ? "Yes ❌" : "No ✅"}
                      </span>
                    </p>
                  </div>
                </div>
                {conductData.otherDetails && (
                  <div className="mt-3">
                    <p className="text-sm">
                      <strong>Other Details:</strong> {conductData.otherDetails}
                    </p>
                  </div>
                )}
                <div className="mt-3 pt-3 border-t">
                  <p className="text-sm font-semibold text-green-600">
                    Marks Awarded: {cert.marksAwarded}/10
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Section B: Co-Curricular Activities */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900">
            Section B: Co-Curricular Activities ({sectionBMarks}/35 marks)
          </h2>
          <div className="space-y-3">
            {sectionB.map((cert: any, index: number) => (
              <div key={cert.id} className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <p className="font-semibold text-blue-900">{index + 1}. {cert.activityType}</p>
                    <p className="text-sm text-gray-700 mt-1">{cert.description}</p>
                  </div>
                  <span className="ml-4 px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-semibold">
                    {cert.marksAwarded} marks
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  <strong>Certificate:</strong> {cert.fileUrl}
                </p>
              </div>
            ))}
            {sectionB.length === 0 && (
              <p className="text-gray-500 text-sm">No co-curricular activities submitted</p>
            )}
          </div>
        </div>

        {/* Section C: Extra-Curricular Activities */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900">
            Section C: Extra-Curricular Activities ({sectionCMarks}/25 marks)
          </h2>
          <div className="space-y-3">
            {sectionC.map((cert: any, index: number) => (
              <div key={cert.id} className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <p className="font-semibold text-green-900">{index + 1}. {cert.activityType}</p>
                    <p className="text-sm text-gray-700 mt-1">{cert.description}</p>
                  </div>
                  <span className="ml-4 px-3 py-1 bg-green-600 text-white rounded-full text-sm font-semibold">
                    {cert.marksAwarded} marks
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  <strong>Certificate:</strong> {cert.fileUrl}
                </p>
              </div>
            ))}
            {sectionC.length === 0 && (
              <p className="text-gray-500 text-sm">No extra-curricular activities submitted</p>
            )}
          </div>
        </div>

        {/* Section D: Continuous Evaluation */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900">
            Section D: Continuous Evaluation ({sectionDMarks}/15 marks)
          </h2>
          {sectionD ? (
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Activity:</strong> {sectionD.activityType}
              </p>
              <p className="text-sm text-gray-700 mb-2">
                <strong>Details:</strong> {sectionD.description}
              </p>
              <p className="text-sm font-semibold text-purple-600">
                Marks Awarded: {sectionD.marksAwarded}/15
              </p>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No evaluation data available</p>
          )}
        </div>

        {/* Section E: Aptitude/Competitive Exam */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900">
            Section E: Aptitude/Competitive Exam ({sectionEMarks}/15 marks)
          </h2>
          {sectionE ? (
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Activity:</strong> {sectionE.activityType}
              </p>
              <p className="text-sm text-gray-700 mb-2">
                <strong>Details:</strong> {sectionE.description}
              </p>
              <p className="text-sm font-semibold text-orange-600">
                Marks Awarded: {sectionE.marksAwarded}/15
              </p>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No evaluation data available</p>
          )}
        </div>

        {/* Status History */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900">Application History</h2>
          <div className="space-y-3">
            {application.statusHistory.map((history: any) => (
              <div key={history.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-gray-900">{history.status.replace(/_/g, " ")}</p>
                    <p className="text-sm text-gray-600">
                      By: {history.changedByUser.name} ({history.changedByUser.role})
                    </p>
                    {history.comments && (
                      <p className="text-sm text-gray-700 mt-1">{history.comments}</p>
                    )}
                  </div>
                  <p className="text-xs text-gray-500" suppressHydrationWarning>
                    {new Date(history.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dean's Final Comments */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900">Dean's Final Comments *</h2>
          <textarea
            value={deanComments}
            onChange={(e) => setDeanComments(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            placeholder="Provide your final comments and decision rationale..."
            required
          />
          <p className="text-xs text-gray-500 mt-2">
            * Required for both approval and rejection
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleReject}
              disabled={loading}
              className="px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300 transition-colors font-semibold"
            >
              {loading ? "Processing..." : "Reject Application"}
            </button>

            <button
              type="button"
              onClick={handleFinalApprove}
              disabled={loading}
              className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 transition-colors font-semibold"
            >
              {loading ? "Processing..." : "Final Approve"}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
