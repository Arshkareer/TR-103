# Mentor Interface Implementation Plan

## Overview
This document outlines how to implement the mentor review interface where mentors can:
1. View student applications
2. Assign Section D marks (Continuous Evaluation - 15 marks)
3. Assign Section E marks (Induction/Aptitude/Competitive Exam - 15 marks)
4. Verify all activities and assign final marks
5. Approve/Reject applications

---

## Database Schema Updates Needed

### Update Application Model in `prisma/schema.prisma`

Add fields for mentor-assigned marks:

```prisma
model Application {
  id                String   @id @default(cuid())
  applicationNumber String   @unique
  
  // Student Info
  studentId         String
  student           Student  @relation(fields: [studentId], references: [id])
  
  // Existing fields...
  
  // MENTOR-ASSIGNED MARKS (NEW)
  sectionDMarks     Int?     @default(0)  // Continuous Evaluation (max 15)
  sectionDComments  String?  @db.Text     // Mentor comments on attendance
  
  sectionEMarks     Int?     @default(0)  // Aptitude/Competitive Exam (max 15)
  sectionEComments  String?  @db.Text     // Mentor comments on performance
  
  // Calculated marks
  sectionAMarks     Int      @default(10) // Conduct (10 if no issues)
  sectionBCMarks    Int      @default(0)  // Combined B+C (max 60)
  totalMarks        Int      @default(0)  // Total (max 100)
  
  // Status
  status            ApplicationStatus @default(PENDING)
  mentorReviewedAt  DateTime?
  mentorComments    String?  @db.Text
  
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
}

enum ApplicationStatus {
  PENDING           // Student submitted, waiting for mentor
  UNDER_REVIEW      // Mentor is reviewing
  APPROVED          // Mentor approved
  REJECTED          // Mentor rejected
  CHANGES_REQUESTED // Mentor requested changes
}
```

---

## File Structure

```
app/
├── mentor/
│   ├── dashboard/
│   │   ├── page.tsx          (existing - shows pending applications)
│   │   └── client.tsx        (existing - URN search)
│   └── applications/
│       ├── [id]/
│       │   ├── page.tsx      (NEW - server component)
│       │   └── client.tsx    (NEW - review interface)
│       └── route.ts          (NEW - API for updating marks)
```

---

## Implementation Steps

### Step 1: Create Mentor Application Review Page

**File:** `app/mentor/applications/[id]/page.tsx`

```typescript
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import MentorReviewClient from "./client"

export default async function MentorApplicationReviewPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await auth()
  
  if (!session || session.user.role !== "MENTOR") {
    redirect("/login")
  }

  // Fetch application with student details
  const application = await prisma.application.findUnique({
    where: { id: params.id },
    include: {
      student: {
        include: {
          user: true,
          mentor: {
            include: {
              user: true,
            },
          },
        },
      },
    },
  })

  if (!application) {
    return <div>Application not found</div>
  }

  // Verify this application belongs to this mentor's students
  if (application.student.mentorId !== session.user.id) {
    return <div>Unauthorized - This application is not assigned to you</div>
  }

  return <MentorReviewClient application={application} mentor={session.user} />
}
```

---

### Step 2: Create Mentor Review Client Component

**File:** `app/mentor/applications/[id]/client.tsx`

```typescript
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function MentorReviewClient({ application, mentor }: any) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  
  // Section D: Continuous Evaluation (max 15)
  const [sectionDMarks, setSectionDMarks] = useState(application.sectionDMarks || 0)
  const [sectionDComments, setSectionDComments] = useState(application.sectionDComments || "")
  
  // Section E: Aptitude/Competitive Exam (max 15)
  const [sectionEMarks, setSectionEMarks] = useState(application.sectionEMarks || 0)
  const [sectionEComments, setSectionEComments] = useState(application.sectionEComments || "")
  
  // Overall comments
  const [mentorComments, setMentorComments] = useState(application.mentorComments || "")

  const handleApprove = async () => {
    if (sectionDMarks > 15 || sectionEMarks > 15) {
      setError("Section D and E marks cannot exceed 15 each")
      return
    }

    setLoading(true)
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
          status: "APPROVED",
        }),
      })

      if (response.ok) {
        alert("Application approved successfully!")
        router.push("/mentor/dashboard")
      } else {
        setError("Failed to approve application")
      }
    } catch (err) {
      setError("An error occurred")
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
          status: "REJECTED",
        }),
      })

      if (response.ok) {
        alert("Application rejected")
        router.push("/mentor/dashboard")
      } else {
        setError("Failed to reject application")
      }
    } catch (err) {
      setError("An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Review Application - {application.student.user.name}
          </h1>
          <p className="text-sm text-gray-600">
            URN: {application.student.urn} | Application No: {application.applicationNumber}
          </p>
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
          {/* Display all student activities here */}
          <p className="text-gray-600">
            Section A (Conduct): {application.sectionAMarks}/10
          </p>
          <p className="text-gray-600">
            Section B+C (Co-Curricular + Extra-Curricular): {application.sectionBCMarks}/60
          </p>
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
              onChange={(e) => setSectionDMarks(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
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
              onChange={(e) => setSectionEMarks(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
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
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Total Marks Summary</h3>
          <div className="grid md:grid-cols-5 gap-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Section A</p>
              <p className="text-2xl font-bold text-blue-600">
                {application.sectionAMarks}/10
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Section B+C</p>
              <p className="text-2xl font-bold text-blue-600">
                {application.sectionBCMarks}/60
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Section D</p>
              <p className="text-2xl font-bold text-green-600">
                {sectionDMarks}/15
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Section E</p>
              <p className="text-2xl font-bold text-green-600">
                {sectionEMarks}/15
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-3xl font-bold text-purple-600">
                {application.sectionAMarks + application.sectionBCMarks + sectionDMarks + sectionEMarks}/100
              </p>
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
            Back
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
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300"
            >
              {loading ? "Processing..." : "Approve"}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
```

---

### Step 3: Create API Route for Mentor Review

**File:** `app/api/applications/[id]/review/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    
    if (!session || session.user.role !== "MENTOR") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const {
      sectionDMarks,
      sectionDComments,
      sectionEMarks,
      sectionEComments,
      mentorComments,
      status,
    } = body

    // Validate marks
    if (sectionDMarks > 15 || sectionEMarks > 15) {
      return NextResponse.json(
        { error: "Section D and E marks cannot exceed 15 each" },
        { status: 400 }
      )
    }

    // Fetch application to verify ownership
    const application = await prisma.application.findUnique({
      where: { id: params.id },
      include: { student: true },
    })

    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 })
    }

    if (application.student.mentorId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    // Calculate total marks
    const totalMarks =
      application.sectionAMarks +
      application.sectionBCMarks +
      sectionDMarks +
      sectionEMarks

    // Update application
    const updated = await prisma.application.update({
      where: { id: params.id },
      data: {
        sectionDMarks,
        sectionDComments,
        sectionEMarks,
        sectionEComments,
        mentorComments,
        totalMarks,
        status,
        mentorReviewedAt: new Date(),
      },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error("Error reviewing application:", error)
    return NextResponse.json(
      { error: "Failed to review application" },
      { status: 500 }
    )
  }
}
```

---

## Summary

### What This Implements:

1. ✅ Mentor can view student applications
2. ✅ Mentor can assign Section D marks (0-15)
3. ✅ Mentor can assign Section E marks (0-15)
4. ✅ Mentor can add comments for each section
5. ✅ Mentor can see total marks calculation (max 100)
6. ✅ Mentor can approve/reject applications
7. ✅ Mentor can add overall feedback

### Database Changes:

- Add `sectionDMarks` field (Int, max 15)
- Add `sectionDComments` field (Text)
- Add `sectionEMarks` field (Int, max 15)
- Add `sectionEComments` field (Text)
- Add `totalMarks` field (Int, max 100)
- Add `mentorReviewedAt` field (DateTime)
- Add `ApplicationStatus` enum

### Files to Create:

1. `app/mentor/applications/[id]/page.tsx` - Server component
2. `app/mentor/applications/[id]/client.tsx` - Review interface
3. `app/api/applications/[id]/review/route.ts` - API endpoint

### Next Steps After Implementation:

1. Update mentor dashboard to show pending applications
2. Add link from dashboard to review page
3. Implement URN search to find specific applications
4. Add application status badges
5. Create student view to see mentor feedback
6. Add email notifications when mentor reviews

---

**Status:** 📋 Plan Ready - Implementation Pending
