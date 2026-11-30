"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

interface FormData {
  // Student Info
  branch: string
  semester: string
  section: string
  academicYear: string
  
  // Section A: Conduct
  conduct: {
    umc: boolean
    misconduct: boolean
    otherDetails: string
  }
  
  // Section B: Co-Curricular
  hackathons: Array<{
    level: string
    position: string
    count: number
    proof: File | null
  }>
  
  projectDetails: string
  projectProof: File | null
  
  publications: Array<{
    type: "conference" | "journal"
    title: string
    isSCI: boolean
    isScopus: boolean
    proof: File | null
  }>
  
  technicalActivities: Array<{
    name: string
    level: string
    position: string
    count: number
    eventsOrganized: number
    committeePosition: string
    proof: File | null
  }>
  
  onlineCourses: Array<{
    courseName: string
    platform: string
    weeks: number
    category: string
    proof: File | null
  }>
  
  startups: Array<{
    name: string
    owners: string
    registrationDetails: string
    proof: File | null
  }>

  memberships: Array<{
    name: string
    type: "international" | "national" | "club"
    proof: File | null
  }>
  
  otherCoCurricular: Array<{
    activity: string
    proof: File | null
  }>
  
  // Section C: Extra-Curricular
  sports: Array<{
    game: string
    level: string
    position: string
    count: number
    isCaptain: boolean
    proof: File | null
  }>
  
  cultural: Array<{
    event: string
    level: string
    position: string
    count: number
    proof: File | null
  }>
  
  ncc: {
    achievement: string
    details: string
    proof: File | null
  }
  
  nss: Array<{
    activity: string
    campsAttended: number
    proof: File | null
  }>
  
  sdg: Array<{
    sdgNumber: number
    activityDetails: string
    level: string
    count: number
    proof: File | null
  }>
  
  sagy: Array<{
    activityDetails: string
    proof: File | null
  }>
}

export default function ApplicationFormClient({ session }: { session: any }) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  
  const [formData, setFormData] = useState<FormData>({
    branch: "",
    semester: "",
    section: "",
    academicYear: "",
    conduct: { umc: false, misconduct: false, otherDetails: "" },
    hackathons: [],
    projectDetails: "",
    projectProof: null,
    publications: [],
    technicalActivities: [],
    onlineCourses: [],
    startups: [],
    memberships: [],
    otherCoCurricular: [],
    sports: [],
    cultural: [],
    ncc: { achievement: "", details: "", proof: null },
    nss: [],
    sdg: [],
    sagy: [],
  })

  const steps = [
    { id: 1, name: "Student Info", section: "Info" },
    { id: 2, name: "Conduct", section: "A" },
    { id: 3, name: "Co-Curricular Part 1", section: "B1" },
    { id: 4, name: "Co-Curricular Part 2", section: "B2" },
    { id: 5, name: "Extra-Curricular Part 1", section: "C1" },
    { id: 6, name: "Extra-Curricular Part 2", section: "C2" },
    { id: 7, name: "Review & Submit", section: "Review" },
  ]

  const calculateMarks = () => {
    let sectionB = 0
    let sectionC = 0
    
    // Calculate Section B marks
    formData.hackathons.forEach(h => {
      if (h.level === "International") {
        sectionB += h.position === "1st" ? 60 : h.position === "2nd" ? 58 : h.position === "3rd" ? 56 : 55
      }
      // Add other levels...
    })
    
    // Calculate Section C marks
    formData.sports.forEach(s => {
      if (s.level === "International") {
        sectionC += s.position === "1st" ? 60 : s.position === "2nd" ? 58 : s.position === "3rd" ? 56 : 55
      }
      // Add other levels...
    })
    
    const combined = Math.min(sectionB + sectionC, 60)
    return { sectionB, sectionC, combined }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    try {
      // Prepare form data for submission
      const submissionData = {
        // Student info from Step 1
        branch: formData.branch || session.user.branch,
        semester: formData.semester || "",
        section: formData.section || session.user.section,
        academicYear: formData.academicYear || "",
        
        // Section A: Conduct
        conduct: formData.conduct,
        
        // Section B: Co-Curricular
        hackathons: formData.hackathons,
        projectDetails: formData.projectDetails,
        publications: formData.publications,
        technicalActivities: formData.technicalActivities,
        onlineCourses: formData.onlineCourses,
        startups: formData.startups,
        memberships: formData.memberships,
        otherCoCurricular: formData.otherCoCurricular,
        
        // Section C: Extra-Curricular
        sports: formData.sports,
        cultural: formData.cultural,
        ncc: formData.ncc,
        nss: formData.nss,
        sdg: formData.sdg,
        sagy: formData.sagy,
      }

      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      })

      const data = await response.json()

      if (response.ok) {
        alert(`Application Submitted Successfully!\n\nApplication Number: ${data.applicationNo}\n\nYour application has been forwarded to your mentor for review.`)
        router.push("/student/dashboard")
      } else {
        setError(data.error || "Failed to submit application")
      }
    } catch (err) {
      console.error("Submission error:", err)
      setError("Failed to submit application. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const addHackathon = () => {
    setFormData({
      ...formData,
      hackathons: [...formData.hackathons, { level: "", position: "", count: 1, proof: null }]
    })
  }

  const addSport = () => {
    setFormData({
      ...formData,
      sports: [...formData.sports, { game: "", level: "", position: "", count: 1, isCaptain: false, proof: null }]
    })
  }

  const addTechnicalActivity = () => {
    setFormData({
      ...formData,
      technicalActivities: [...formData.technicalActivities, { 
        name: "", 
        level: "", 
        position: "", 
        count: 1, 
        eventsOrganized: 0, 
        committeePosition: "", 
        proof: null 
      }]
    })
  }

  const updateTechnicalActivity = (index: number, field: string, value: any) => {
    const updated = [...formData.technicalActivities]
    updated[index] = { ...updated[index], [field]: value }
    setFormData({ ...formData, technicalActivities: updated })
  }

  const removeTechnicalActivity = (index: number) => {
    setFormData({
      ...formData,
      technicalActivities: formData.technicalActivities.filter((_, i) => i !== index)
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Mentoring and Professional Development Proforma
          </h1>
          <p className="text-sm text-gray-600">B.Tech. Application Form</p>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  currentStep >= step.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step.id}
                </div>
                <span className="ml-2 text-sm font-medium hidden md:block">{step.name}</span>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-1 mx-2 ${
                    currentStep > step.id ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Form */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {/* Step 1: Student Info */}
          {currentStep === 1 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Student Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input type="text" value={session.user.name} disabled className="w-full px-4 py-2 border rounded-lg bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">University Roll No.</label>
                  <input type="text" value={session.user.urn} disabled className="w-full px-4 py-2 border rounded-lg bg-gray-50" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Branch *</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Computer Science" 
                    className="w-full px-4 py-2 border rounded-lg"
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Semester *</label>
                  <select 
                    className="w-full px-4 py-2 border rounded-lg"
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                    required
                  >
                    <option value="">Select Semester</option>
                    <option value="1st">1st</option>
                    <option value="2nd">2nd</option>
                    <option value="3rd">3rd</option>
                    <option value="4th">4th</option>
                    <option value="5th">5th</option>
                    <option value="6th">6th</option>
                    <option value="7th">7th</option>
                    <option value="8th">8th</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Section *</label>
                  <input 
                    type="text" 
                    placeholder="e.g., A" 
                    className="w-full px-4 py-2 border rounded-lg"
                    value={formData.section}
                    onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Academic Year *</label>
                  <input 
                    type="text" 
                    placeholder="e.g., 2024-25" 
                    className="w-full px-4 py-2 border rounded-lg"
                    value={formData.academicYear}
                    onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Section A - Conduct */}
          {currentStep === 2 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Section A: Conduct (Marks 10)</h2>
              <p className="text-sm text-gray-600 mb-4">
                Is any disciplinary action taken against you in this Academic year?
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.conduct.umc}
                      onChange={(e) => setFormData({
                        ...formData,
                        conduct: { ...formData.conduct, umc: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <span>UMC (Unfair Means Case)</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.conduct.misconduct}
                      onChange={(e) => setFormData({
                        ...formData,
                        conduct: { ...formData.conduct, misconduct: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <span>Misconduct</span>
                  </label>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Any Other (Give Detail)</label>
                  <textarea
                    value={formData.conduct.otherDetails}
                    onChange={(e) => setFormData({
                      ...formData,
                      conduct: { ...formData.conduct, otherDetails: e.target.value }
                    })}
                    className="w-full px-4 py-2 border rounded-lg"
                    rows={3}
                    placeholder="Provide details if any..."
                  />
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>Note:</strong> Marks to be awarded to all students except against whom any disciplinary action is taken. Mentor to verify same.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Section B Part 1 - Hackathons & Projects */}
          {currentStep === 3 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Section B: Co-Curricular Activities (Part 1)</h2>
              
              {/* Hackathons */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">a) Hackathons</h3>
                {formData.hackathons.map((hackathon, index) => (
                  <div key={index} className="border rounded-lg p-4 mb-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Level *</label>
                        <select className="w-full px-4 py-2 border rounded-lg" required>
                          <option value="">Select Level</option>
                          <option value="International">International</option>
                          <option value="National">National</option>
                          <option value="State">State</option>
                          <option value="Institute">Institute</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Position *</label>
                        <select className="w-full px-4 py-2 border rounded-lg" required>
                          <option value="">Select Position</option>
                          <option value="1st">1st Position</option>
                          <option value="2nd">2nd Position</option>
                          <option value="3rd">3rd Position</option>
                          <option value="Participation">Participation (No position)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Count</label>
                        <input type="number" min="1" defaultValue="1" className="w-full px-4 py-2 border rounded-lg" />
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-sm font-medium mb-1">Upload Proof *</label>
                        <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" required />
                      </div>
                    </div>
                    {formData.hackathons.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setFormData({
                          ...formData,
                          hackathons: formData.hackathons.filter((_, i) => i !== index)
                        })}
                        className="mt-2 text-red-600 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addHackathon}
                  className="px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600"
                >
                  + Add Hackathon
                </button>
              </div>

              {/* Project Development */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">b) Project Developed and Presented Outside Institute</h3>
                <div className="border rounded-lg p-4">
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Project Details</label>
                    <textarea
                      value={formData.projectDetails}
                      onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg"
                      rows={4}
                      placeholder="Describe your project and where it was presented..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Upload Proof</label>
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" />
                    <p className="text-xs text-gray-500 mt-1">5 marks per participation</p>
                  </div>
                </div>
              </div>

              {/* Research Publications */}
              <div>
                <h3 className="text-lg font-semibold mb-3">c) Research Publications</h3>
                <div className="border rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Type</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select Type</option>
                        <option value="conference">Conference Paper</option>
                        <option value="journal">Journal Paper</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Title</label>
                      <input type="text" placeholder="Publication title" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 mb-4">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">SCI Indexed (+50 marks)</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">Scopus Indexed (+25 marks)</span>
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Upload Proof</label>
                    <input type="file" accept=".pdf" className="w-full px-4 py-2 border rounded-lg" />
                    <p className="text-xs text-gray-500 mt-1">Conference: 5 marks | Journal: 10 marks</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Section B Part 2 - Technical Activities, Online Courses & Startups */}
          {currentStep === 4 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Section B: Co-Curricular Activities (Part 2)</h2>
              
              {/* Technical Activities */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">d) Technical Activities</h3>
                {formData.technicalActivities.map((activity, index) => (
                  <div key={index} className="border rounded-lg p-4 mb-4">
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-1">Activity Name *</label>
                      <input 
                        type="text" 
                        placeholder="e.g., Coding Competition, Tech Fest" 
                        className="w-full px-4 py-2 border rounded-lg"
                        value={activity.name}
                        onChange={(e) => updateTechnicalActivity(index, 'name', e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Level *</label>
                        <select 
                          className="w-full px-4 py-2 border rounded-lg"
                          value={activity.level}
                          onChange={(e) => updateTechnicalActivity(index, 'level', e.target.value)}
                          required
                        >
                          <option value="">Select Level</option>
                          <option value="International">International</option>
                          <option value="National">National</option>
                          <option value="State">State</option>
                          <option value="Institute">Institute</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Position *</label>
                        <select 
                          className="w-full px-4 py-2 border rounded-lg"
                          value={activity.position}
                          onChange={(e) => updateTechnicalActivity(index, 'position', e.target.value)}
                          required
                        >
                          <option value="">Select Position</option>
                          <option value="1st">1st Position</option>
                          <option value="2nd">2nd Position</option>
                          <option value="3rd">3rd Position</option>
                          <option value="Participation">Participation</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Count</label>
                        <input 
                          type="number" 
                          min="1" 
                          value={activity.count}
                          onChange={(e) => updateTechnicalActivity(index, 'count', parseInt(e.target.value))}
                          className="w-full px-4 py-2 border rounded-lg" 
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Events Organized (Total Count)</h4>
                      <div className="grid md:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm mb-1">International</label>
                          <input 
                            type="number" 
                            min="0" 
                            placeholder="Count" 
                            className="w-full px-4 py-2 border rounded-lg"
                            onChange={(e) => {
                              const val = parseInt(e.target.value) || 0
                              updateTechnicalActivity(index, 'eventsOrganized', val)
                            }}
                          />
                          <p className="text-xs text-gray-500">50 marks each</p>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">National</label>
                          <input type="number" min="0" placeholder="Count" className="w-full px-4 py-2 border rounded-lg" />
                          <p className="text-xs text-gray-500">40 marks each</p>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">State</label>
                          <input type="number" min="0" placeholder="Count" className="w-full px-4 py-2 border rounded-lg" />
                          <p className="text-xs text-gray-500">30 marks each</p>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">Institute</label>
                          <input type="number" min="0" placeholder="Count" className="w-full px-4 py-2 border rounded-lg" />
                          <p className="text-xs text-gray-500">10 marks each</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Position Held in Committee</h4>
                      <select 
                        className="w-full px-4 py-2 border rounded-lg"
                        value={activity.committeePosition}
                        onChange={(e) => updateTechnicalActivity(index, 'committeePosition', e.target.value)}
                      >
                        <option value="">Select Position</option>
                        <option value="Convener">Convener (10 marks)</option>
                        <option value="Co-Convener">Co-Convener (8 marks)</option>
                        <option value="Secretary">Secretary (6 marks)</option>
                        <option value="Executive">Executive Member (5 marks)</option>
                        <option value="Active">Active Member (3 marks)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Upload Proof *</label>
                      <input 
                        type="file" 
                        accept=".pdf,.jpg,.jpeg,.png" 
                        className="w-full px-4 py-2 border rounded-lg"
                        onChange={(e) => updateTechnicalActivity(index, 'proof', e.target.files?.[0] || null)}
                        required
                      />
                    </div>

                    {formData.technicalActivities.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeTechnicalActivity(index)}
                        className="mt-2 text-red-600 text-sm hover:text-red-800"
                      >
                        Remove Activity
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addTechnicalActivity}
                  className="px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600"
                >
                  + Add Technical Activity
                </button>
              </div>
              
              {/* Online Courses */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">e) SWAYAM-NPTEL MOOC or Other Online Courses</h3>
                <div className="border rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Course Name</label>
                      <input type="text" placeholder="e.g., Data Structures" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Platform</label>
                      <input type="text" placeholder="e.g., NPTEL, Coursera" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Course Duration (Weeks)</label>
                      <input type="number" min="1" placeholder="e.g., 12" className="w-full px-4 py-2 border rounded-lg" />
                      <p className="text-xs text-gray-500 mt-1">Weeks × 4 marks</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">NPTEL Category (if applicable)</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Not Applicable</option>
                        <option value="Star">Star (+10 marks)</option>
                        <option value="Topper">Topper in Course (+5 marks)</option>
                        <option value="Gold">Gold Category (+4 marks)</option>
                        <option value="Silver">Silver Category (+3 marks)</option>
                        <option value="Elite">Elite Category (+2 marks)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Upload Certificate</label>
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                </div>
              </div>

              {/* Startup Initiative */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">f) Startup Initiative</h3>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> Startup should be DPIIT registered (not earlier than 2 years from date of claim)
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Startup Name</label>
                      <input type="text" placeholder="Name of your startup" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Owner(s) Names</label>
                      <input type="text" placeholder="Comma separated names" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">DPIIT Registration Details</label>
                      <textarea className="w-full px-4 py-2 border rounded-lg" rows={3} placeholder="Registration number, date, etc." />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">Upload Registration Certificate</label>
                      <input type="file" accept=".pdf" className="w-full px-4 py-2 border rounded-lg" />
                      <p className="text-xs text-gray-500 mt-1">60 marks per registered startup</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Societies Membership */}
              <div>
                <h3 className="text-lg font-semibold mb-3">g) Professional Societies/Bodies/Chapters/Clubs Membership</h3>
                <div className="border rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Society/Club Name</label>
                      <input type="text" placeholder="e.g., IEEE, ACM" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Type</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select Type</option>
                        <option value="international">International (7 marks)</option>
                        <option value="national">National (5 marks)</option>
                        <option value="club">Club (3 marks)</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">Upload Membership Proof</label>
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Section C Part 1 - Sports & Cultural */}
          {currentStep === 5 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Section C: Extra-Curricular Activities (Part 1)</h2>
              
              {/* Sports */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">a) Sports</h3>
                {formData.sports.map((sport, index) => (
                  <div key={index} className="border rounded-lg p-4 mb-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Game/Sport *</label>
                        <input type="text" placeholder="e.g., Cricket, Football" className="w-full px-4 py-2 border rounded-lg" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Level *</label>
                        <select className="w-full px-4 py-2 border rounded-lg" required>
                          <option value="">Select Level</option>
                          <option value="International">International</option>
                          <option value="National">National</option>
                          <option value="Inter-University">Inter-University</option>
                          <option value="State">State</option>
                          <option value="University">University</option>
                          <option value="Institute">Institute</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Position *</label>
                        <select className="w-full px-4 py-2 border rounded-lg" required>
                          <option value="">Select Position</option>
                          <option value="1st">1st Position</option>
                          <option value="2nd">2nd Position</option>
                          <option value="3rd">3rd Position</option>
                          <option value="Participation">Participation</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Count</label>
                        <input type="number" min="1" defaultValue="1" className="w-full px-4 py-2 border rounded-lg" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" />
                          <span className="text-sm">Captain of Team (+15 marks for International/National level)</span>
                        </label>
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-sm font-medium mb-1">Upload Proof *</label>
                        <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" required />
                      </div>
                    </div>
                    {formData.sports.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setFormData({
                          ...formData,
                          sports: formData.sports.filter((_, i) => i !== index)
                        })}
                        className="mt-2 text-red-600 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addSport}
                  className="px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600"
                >
                  + Add Sport
                </button>
              </div>

              {/* Cultural */}
              <div>
                <h3 className="text-lg font-semibold mb-3">b) Cultural</h3>
                <div className="border rounded-lg p-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Cultural Event</label>
                      <input type="text" placeholder="e.g., Dance, Music, Drama" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Level</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select Level</option>
                        <option value="International">International</option>
                        <option value="National">National</option>
                        <option value="Inter-University">Inter-University</option>
                        <option value="State">State</option>
                        <option value="University">University</option>
                        <option value="Institute">Institute</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Position</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select Position</option>
                        <option value="1st">1st Position</option>
                        <option value="2nd">2nd Position</option>
                        <option value="3rd">3rd Position</option>
                        <option value="Participation">Participation</option>
                      </select>
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-sm font-medium mb-1">Upload Proof</label>
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Section C Part 2 - NCC, NSS, SDG */}
          {currentStep === 6 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Section C: Extra-Curricular Activities (Part 2)</h2>
              
              {/* NCC */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">c) NCC</h3>
                <div className="border rounded-lg p-4">
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Highest Achievement</label>
                    <select className="w-full px-4 py-2 border rounded-lg">
                      <option value="">Select Achievement</option>
                      <option value="Republic Day">National Level Republic Day Parade Camp (60 marks)</option>
                      <option value="SUO">Senior Under Officer - SUO (55 marks)</option>
                      <option value="UO">Under Officer - UO (45 marks)</option>
                      <option value="Other Ranks">Other Ranks (35 marks)</option>
                      <option value="Best Cadet National">Best Cadet National Level (55 marks)</option>
                      <option value="Best Cadet State">Best Cadet State Level (50 marks)</option>
                      <option value="Best Cadet Group">Best Cadet Group Level (45 marks)</option>
                      <option value="C Certificate">C Certificate (40 marks)</option>
                      <option value="B Certificate">B Certificate (30 marks)</option>
                      <option value="Enrollment">NCC Enrollment (15 marks)</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Details</label>
                    <textarea className="w-full px-4 py-2 border rounded-lg" rows={3} placeholder="Provide details of your NCC achievement..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Upload Proof</label>
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                </div>
              </div>

              {/* NSS */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">d) NSS</h3>
                <div className="border rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Activity Type</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select Activity</option>
                        <option value="Tree Plantation">One Student One Tree</option>
                        <option value="Jal Shakti">Jal Shakti Abhiyan</option>
                        <option value="Blood Donation">Blood Donation</option>
                        <option value="Swachh Bharat">Swachh Bharat Abhiyan</option>
                        <option value="Community Service">Community Service</option>
                        <option value="Social Internship">Social Internship</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Week Camps Attended</label>
                      <input type="number" min="0" placeholder="Number of camps" className="w-full px-4 py-2 border rounded-lg" />
                      <p className="text-xs text-gray-500 mt-1">25 marks per week camp</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">NSS Membership (+10 marks)</span>
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Upload Proof</label>
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" />
                    <p className="text-xs text-gray-500 mt-1">5 marks per participation</p>
                  </div>
                </div>
              </div>

              {/* SDG Activities */}
              <div>
                <h3 className="text-lg font-semibold mb-3">e) Sustainable Development Goals (SDG's)</h3>
                <div className="border rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">SDG Number</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select SDG</option>
                        <option value="1">SDG 1: No Poverty</option>
                        <option value="2">SDG 2: Zero Hunger</option>
                        <option value="3">SDG 3: Good Health and Well-being</option>
                        <option value="4">SDG 4: Quality Education</option>
                        <option value="5">SDG 5: Gender Equality</option>
                        <option value="6">SDG 6: Clean Water and Sanitation</option>
                        <option value="7">SDG 7: Affordable and Clean Energy</option>
                        <option value="8">SDG 8: Decent Work and Economic Growth</option>
                        <option value="9">SDG 9: Industry, Innovation and Infrastructure</option>
                        <option value="10">SDG 10: Reduced Inequalities</option>
                        <option value="11">SDG 11: Sustainable Cities and Communities</option>
                        <option value="12">SDG 12: Responsible Consumption and Production</option>
                        <option value="13">SDG 13: Climate Action</option>
                        <option value="14">SDG 14: Life Below Water</option>
                        <option value="15">SDG 15: Life on Land</option>
                        <option value="16">SDG 16: Peace, Justice and Strong Institutions</option>
                        <option value="17">SDG 17: Partnerships for the Goals</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Level</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select Level</option>
                        <option value="Institute">Institute/Village (20 marks)</option>
                        <option value="Town">Town (25 marks)</option>
                        <option value="City">City (30 marks)</option>
                        <option value="State">State (40 marks)</option>
                        <option value="National">National (50 marks)</option>
                        <option value="International">International (60 marks)</option>
                      </select>
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Activity Details</label>
                    <textarea className="w-full px-4 py-2 border rounded-lg" rows={3} placeholder="Describe your SDG activity..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Upload Proof</label>
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 7: Review & Submit */}
          {currentStep === 7 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Review & Submit</h2>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Marks Summary</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Section A</p>
                    <p className="text-2xl font-bold text-blue-600">10/10</p>
                    <p className="text-xs text-gray-500">Conduct (Pending Mentor Verification)</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Section B+C</p>
                    <p className="text-2xl font-bold text-blue-600">Pending/60</p>
                    <p className="text-xs text-gray-500">Co-Curricular + Extra-Curricular (Combined Max)</p>
                    <p className="text-xs text-orange-600 mt-1">Mentor will calculate</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Mentor Sections</p>
                    <p className="text-2xl font-bold text-orange-600">--/30</p>
                    <p className="text-xs text-gray-500">Section D (15) + Section E (15)</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Total Marks (After Mentor Review)</p>
                    <p className="text-3xl font-bold text-green-600">--/100</p>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-2 text-orange-800">📋 Mentor Will Assign:</h4>
                <ul className="text-sm text-orange-800 space-y-1 list-disc list-inside">
                  <li><strong>Section D (15 marks):</strong> Continuous Evaluation - Attendance and participation in mentoring classes</li>
                  <li><strong>Section E (15 marks):</strong> Induction/Aptitude/Competitive Exam performance</li>
                </ul>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-2">⚠️ Important Notes:</h4>
                <ul className="text-sm text-yellow-800 space-y-1 list-disc list-inside">
                  <li>Maximum marks for Section B + C combined is 60 (not 120)</li>
                  <li>Total maximum marks is 100</li>
                  <li>All activities must have documentary proof attached</li>
                  <li>Mentor will verify and award final marks</li>
                  <li>False information will lead to strict disciplinary action</li>
                </ul>
              </div>

              <div className="border rounded-lg p-4 mb-6">
                <label className="flex items-center">
                  <input type="checkbox" required className="mr-2" />
                  <span className="text-sm">
                    I hereby declare that all the information provided is true and correct to the best of my knowledge. 
                    I understand that providing false information or forged documents will lead to strict disciplinary action.
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              type="button"
              onClick={() => {
                if (currentStep > 1) setCurrentStep(currentStep - 1)
                else router.back()
              }}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              {currentStep === 1 ? "Cancel" : "Previous"}
            </button>
            
            {currentStep < 7 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep + 1)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300"
              >
                {loading ? "Submitting..." : "Submit Application"}
              </button>
            )}
          </div>
        </form>
      </main>
    </div>
  )
}
