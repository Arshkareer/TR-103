"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function DeanDashboardClient({ session, applications }: { session: any; applications: any[] }) {
  const router = useRouter()
  const [searchUrn, setSearchUrn] = useState("")
  const [filter, setFilter] = useState("all")

  const handleLogout = async () => {
    await fetch("/api/auth/signout", { method: "POST" })
    router.push("/")
    router.refresh()
  }

  // Filter applications
  const filteredApplications = applications.filter((app) => {
    const matchesSearch = searchUrn === "" || app.student.user.urn.toLowerCase().includes(searchUrn.toLowerCase())
    const matchesFilter = filter === "all" || app.status === filter
    return matchesSearch && matchesFilter
  })

  const totalApplications = applications.length
  const pendingReview = applications.filter((app) => app.status === "FORWARDED_TO_DEAN").length
  const approvedApplications = applications.filter((app) => app.status === "APPROVED").length
  const rejectedApplications = applications.filter((app) => app.status === "REJECTED_BY_DEAN").length

  const getStatusColor = (status: string) => {
    switch (status) {
      case "FORWARDED_TO_DEAN":
        return "bg-yellow-100 text-yellow-800"
      case "APPROVED":
        return "bg-green-100 text-green-800"
      case "REJECTED_BY_DEAN":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatStatus = (status: string) => {
    return status.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dean Dashboard</h1>
            <p className="text-sm text-gray-600">Welcome, {session?.user.name}</p>
            <p className="text-xs text-gray-500">Student Welfare Office</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Applications</p>
                <p className="text-3xl font-bold text-gray-900">{totalApplications}</p>
                <p className="text-xs text-gray-500 mt-1">Forwarded by mentors</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Review</p>
                <p className="text-3xl font-bold text-yellow-600">{pendingReview}</p>
                <p className="text-xs text-gray-500 mt-1">Awaiting dean approval</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-3xl font-bold text-green-600">{approvedApplications}</p>
                <p className="text-xs text-gray-500 mt-1">Finally approved</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rejected</p>
                <p className="text-3xl font-bold text-red-600">{rejectedApplications}</p>
                <p className="text-xs text-gray-500 mt-1">Rejected by dean</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Search & Filter</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Search by URN</label>
              <input
                type="text"
                placeholder="Enter student URN..."
                value={searchUrn}
                onChange={(e) => setSearchUrn(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Filter by Status</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Applications</option>
                <option value="FORWARDED_TO_DEAN">Pending Review</option>
                <option value="APPROVED">Approved by Dean</option>
                <option value="REJECTED_BY_DEAN">Rejected by Dean</option>
              </select>
            </div>
          </div>
        </div>

        {/* Applications Table */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Applications for Review</h2>
          {filteredApplications.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Application No.</th>
                    <th className="text-left py-3 px-4">Student</th>
                    <th className="text-left py-3 px-4">URN</th>
                    <th className="text-left py-3 px-4">Mentor</th>
                    <th className="text-left py-3 px-4">Reviewed</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Total Marks</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((app: any) => (
                    <tr key={app.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{app.applicationNo}</td>
                      <td className="py-3 px-4">{app.student.user.name}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{app.student.user.urn}</td>
                      <td className="py-3 px-4 text-sm">{app.mentor.user.name}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {app.mentorReviewedAt ? new Date(app.mentorReviewedAt).toLocaleDateString() : "N/A"}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                          {formatStatus(app.status)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-bold text-lg">{app.totalMarks}/100</span>
                      </td>
                      <td className="py-3 px-4">
                        <a
                          href={`/dean/applications/${app.id}`}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          View Details
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p>No applications found</p>
              <p className="text-sm mt-2">
                {searchUrn ? "Try a different search term" : "Applications approved by mentors will appear here"}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
