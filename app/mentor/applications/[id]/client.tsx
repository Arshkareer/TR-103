"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function MentorReviewClient({ application, mentor }: { application: any; mentor: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  
  // Section D: Continuous Evaluation (max 15)
  const [sectionDMarks, setSectionDMarks] = useState(0)
  const [sectionDComments, setSectionDComments] = useState("")
  
  // Section E: Aptitude/Competitive Exam (max 15)
  const [sectionEMarks, setSectionEMarks] = useState(0)
  const [sectionEComments, setSectionEComments] = useState("")
  
  // Overall comments
  const [mentorComments, setMentorComments] = useState("")

  // Group certificates by category
  const sectionA = application.certificates.filter((cert: any) => cert.category === "SECTION_A")
  const sectionB = application.certificates.filter((cert: any) => cert.category === "SECTION_B")
  const sectionC = application.certificates.filter((cert: any) => cert.category === "SECTION_C")

  // Calculate total marks
  const sectionAMarks = 10 // From conduct
  const sectionBCMarks = application.totalMarks - sectionAMarks // Estimated B+C marks
  const totalMarks = sectionAMarks + sectionBCMarks + sectionDMarks + sectionEMarks

  const handleApprove = async () => {
    if (sectionDMarks > 15 || sectionEMarks > 15) {
      setError("Section D and E marks cannot exceed 15 each")
      return
    }

    if (sectionDMarks < 0 || sectionEMarks < 0) {
      setError("Marks cannot be negative")
      return
    }

    setLoading(true)
    setError("")
    
    try {
      const response = await fetch(`/api/applications/${application.id}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectionDMarks,
          sectionDComments,
          sectionEMarks,
          sectionEComments,
          mentorComments,
          status: "APPROVED_BY_MENTOR",
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert(`Application Approved by Mentor!\n\nTotal Marks: ${totalMarks}/100\n\nYou can now forward this to Dean for final approval.`)
        router.push("/mentor/dashboard")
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

  const handleForwardToDean = async () => {
    if (sectionDMarks > 15 || sectionEMarks > 15) {
      setError("Section D and E marks cannot exceed 15 each")
      return
    }

    if (sectionDMarks < 0 || sectionEMarks < 0) {
      setError("Marks cannot be negative")
      return
    }

    setLoading(true)
    setError("")
    
    try {
      const response = await fetch(`/api/applications/${application.id}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectionDMarks,
          sectionDComments,
          sectionEMarks,
          sectionEComments,
          mentorComments,
          status: "FORWARDED_TO_DEAN",
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert(`Application Forwarded to Dean!\n\nTotal Marks: ${totalMarks}/100\n\nThe Dean will review and provide final approval.`)
        router.push("/mentor/dashboard")
        router.refresh()
      } else {
        setError(data.error || "Failed to forward application")
      }
    } catch (err) {
      console.error("Forward error:", err)
      setError("An error occurred while forwarding")
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async () => {
    if (!mentorComments.trim()) {
      setError("Please provide comments for rejection")
      return
    }

    setLoading(true)
    setError("")
    
    try {
      const response = await fetch(`/api/applications/${application.id}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectionDMarks: 0,
          sectionDComments,
          sectionEMarks: 0,
          sectionEComments,
          mentorComments,
          status: "REJECTED_BY_MENTOR",
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert("Application Rejected\n\nThe student will be notified with your feedback.")
        router.push("/mentor/dashboard")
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
                Review Application
              </h1>
              <p className="text-sm text-gray-600">
                {application.student.user.name} (URN: {application.student.user.urn})
              </p>
              <p className="text-xs text-gray-500">
                Application No: {application.applicationNo} | Submitted: {new Date(application.submittedAt).toLocaleDateString()}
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

        {/* Student Activities Summary */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Student Submitted Activities</h2>
          
          {/* Section A: Conduct */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-700">Section A: Conduct</h3>
            {sectionA.map((cert: any) => {
              const conductData = JSON.parse(cert.description)
              return (
                <div key={cert.id} className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>UMC:</strong> {conductData.umc ? "Yes ❌" : "No ✅"}
                  </p>
                  <p className="text-sm">
                    <strong>Misconduct:</strong> {conductData.misconduct ? "Yes ❌" : "No ✅"}
                  </p>
                  {conductData.otherDetails && (
                    <p className="text-sm mt-2">
                      <strong>Other Details:</strong> {conductData.otherDetails}
                    </p>
                  )}
                  <p className="text-sm mt-2 font-semibold text-green-600">
                    Marks: {cert.marksAwarded}/10
                  </p>
                </div>
              )
            })}
          </div>

          {/* Section B: Co-Curricular */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-700">Section B: Co-Curricular Activities</h3>
            <div className="space-y-2">
              {sectionB.map((cert: any) => (
                <div key={cert.id} className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                  <p className="font-medium text-blue-900">{cert.activityType}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {cert.description.length > 100 
                      ? `${cert.description.substring(0, 100)}...` 
                      : cert.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    File: {cert.fileUrl}
                  </p>
                </div>
              ))}
              {sectionB.length === 0 && (
                <p className="text-gray-500 text-sm">No co-curricular activities submitted</p>
              )}
            </div>
          </div>

          {/* Section C: Extra-Curricular */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-700">Section C: Extra-Curricular Activities</h3>
            <div className="space-y-2">
              {sectionC.map((cert: any) => (
                <div key={cert.id} className="bg-green-50 p-3 rounded-lg border border-green-200">
                  <p className="font-medium text-green-900">{cert.activityType}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {cert.description.length > 100 
                      ? `${cert.description.substring(0, 100)}...` 
                      : cert.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    File: {cert.fileUrl}
                  </p>
                </div>
              ))}
              {sectionC.length === 0 && (
                <p className="text-gray-500 text-sm">No extra-curricular activities submitted</p>
              )}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Current Estimated Marks:</strong> Section A: {sectionAMarks}/10 | Section B+C: {sectionBCMarks}/60
            </p>
          </div>
        </div>

        {/* Section D: Continuous Evaluation */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">
            Section D: Continuous Evaluation (Max 15 Marks)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Attendance and participation in mentoring classes
          </p>
          
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Marks (0-15) *
            </label>
            <input
              type="number"
              min="0"
              max="15"
              value={sectionDMarks}
              onChange={(e) => setSectionDMarks(Math.min(15, Math.max(0, parseInt(e.target.value) || 0)))}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Based on attendance and participation</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">
              Comments (Attendance, Participation)
            </label>
            <textarea
              value={sectionDComments}
              onChange={(e) => setSectionDComments(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              rows={3}
              placeholder="Provide details about attendance and participation..."
            />
          </div>
        </div>

        {/* Section E: Aptitude/Competitive Exam */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">
            Section E: Induction/Aptitude/Competitive Exam (Max 15 Marks)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            • 1st Year: Induction program performance<br />
            • 2nd/3rd Year: Aptitude test performance<br />
            • 4th Year: Competitive exams (GATE, GRE, CAT, etc.)
          </p>
          
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Marks (0-15) *
            </label>
            <input
              type="number"
              min="0"
              max="15"
              value={sectionEMarks}
              onChange={(e) => setSectionEMarks(Math.min(15, Math.max(0, parseInt(e.target.value) || 0)))}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Based on test/exam performance</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">
              Comments (Performance Details)
            </label>
            <textarea
              value={sectionEComments}
              onChange={(e) => setSectionEComments(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              rows={3}
              placeholder="Provide details about performance..."
            />
          </div>
        </div>

        {/* Total Marks Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Total Marks Summary</h3>
          <div className="grid md:grid-cols-5 gap-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Section A</p>
              <p className="text-2xl font-bold text-blue-600">{sectionAMarks}/10</p>
              <p className="text-xs text-gray-500">Conduct</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Section B+C</p>
              <p className="text-2xl font-bold text-blue-600">{sectionBCMarks}/60</p>
              <p className="text-xs text-gray-500">Activities</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Section D</p>
              <p className="text-2xl font-bold text-green-600">{sectionDMarks}/15</p>
              <p className="text-xs text-gray-500">Attendance</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Section E</p>
              <p className="text-2xl font-bold text-green-600">{sectionEMarks}/15</p>
              <p className="text-xs text-gray-500">Aptitude</p>
            </div>
            <div className="text-center bg-white rounded-lg p-2">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-3xl font-bold text-purple-600">{totalMarks}/100</p>
              <p className="text-xs text-gray-500">Final Marks</p>
            </div>
          </div>
        </div>

        {/* Overall Comments */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Overall Comments</h2>
          <textarea
            value={mentorComments}
            onChange={(e) => setMentorComments(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
            rows={4}
            placeholder="Provide overall feedback for the student..."
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleReject}
              disabled={loading}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300"
            >
              {loading ? "Processing..." : "Reject"}
            </button>
            
            <button
              type="button"
              onClick={handleApprove}
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300"
            >
              {loading ? "Processing..." : "Approve by Mentor"}
            </button>

            <button
              type="button"
              onClick={handleForwardToDean}
              disabled={loading}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300"
            >
              {loading ? "Processing..." : "Forward to Dean"}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
