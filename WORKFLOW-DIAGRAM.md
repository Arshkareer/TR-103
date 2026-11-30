# Application Workflow Diagram

## Current Implementation Status

```
┌─────────────────────────────────────────────────────────────────┐
│                    STUDENT APPLICATION FLOW                      │
└─────────────────────────────────────────────────────────────────┘

Step 1: Student Info
┌──────────────────────────────────────┐
│ • Name (auto-filled)                 │
│ • URN (auto-filled)                  │
│ • Branch, Semester, Section          │
│ • Academic Year                      │
└──────────────────────────────────────┘
                ↓

Step 2: Section A - Conduct (10 marks)
┌──────────────────────────────────────┐
│ • UMC checkbox                       │
│ • Misconduct checkbox                │
│ • Other details (textarea)           │
└──────────────────────────────────────┘
                ↓

Step 3: Section B Part 1
┌──────────────────────────────────────┐
│ a) Hackathons                        │
│    • Level, Position, Count, Proof   │
│                                      │
│ b) Projects                          │
│    • Details, Proof                  │
│                                      │
│ c) Research Publications             │
│    • Type, Title, SCI/Scopus, Proof  │
└──────────────────────────────────────┘
                ↓

Step 4: Section B Part 2 ✅ FIXED
┌──────────────────────────────────────┐
│ d) Technical Activities ✅           │
│    • Activity Name                   │
│    • Level, Position, Count          │
│    • Events Organized (Int/Nat/...)  │
│    • Committee Position              │
│    • Proof Upload                    │
│    • [+ Add Activity] [Remove]       │
│                                      │
│ e) Online Courses                    │
│    • Course, Platform, Weeks, Proof  │
│                                      │
│ f) Startups                          │
│    • Name, Owners, DPIIT Reg, Proof  │
│                                      │
│ g) Memberships                       │
│    • Society, Type, Proof            │
└──────────────────────────────────────┘
                ↓

Step 5: Section C Part 1
┌──────────────────────────────────────┐
│ a) Sports                            │
│    • Game, Level, Position, Captain  │
│                                      │
│ b) Cultural                          │
│    • Event, Level, Position, Proof   │
└──────────────────────────────────────┘
                ↓

Step 6: Section C Part 2
┌──────────────────────────────────────┐
│ c) NCC                               │
│    • Achievement, Details, Proof     │
│                                      │
│ d) NSS                               │
│    • Activity, Camps, Proof          │
│                                      │
│ e) SDG Activities                    │
│    • SDG Number, Level, Details      │
└──────────────────────────────────────┘
                ↓

Step 7: Review & Submit ✅ UPDATED
┌──────────────────────────────────────┐
│ Marks Summary:                       │
│ ┌────────┬────────┬────────────┐    │
│ │ Sec A  │ Sec B+C│  Mentor    │    │
│ │ 10/10  │ --/60  │ Sections   │    │
│ │        │        │  --/30     │    │
│ └────────┴────────┴────────────┘    │
│                                      │
│ 📋 Mentor Will Assign:               │
│ • Section D (15): Attendance         │
│ • Section E (15): Aptitude           │
│                                      │
│ ☑ Declaration Checkbox               │
│ [Submit Application]                 │
└──────────────────────────────────────┘
                ↓
        ⏳ TO BE IMPLEMENTED
┌──────────────────────────────────────┐
│ Save to Database                     │
│ • Generate Application Number        │
│ • Status: PENDING                    │
│ • Link to Assigned Mentor            │
└──────────────────────────────────────┘
```

---

```
┌─────────────────────────────────────────────────────────────────┐
│                    MENTOR REVIEW FLOW                            │
│                  ⏳ TO BE IMPLEMENTED                            │
└─────────────────────────────────────────────────────────────────┘

Mentor Dashboard
┌──────────────────────────────────────┐
│ Pending Applications:                │
│ ┌──────────────────────────────────┐ │
│ │ App #001 - Arsh Kumar            │ │
│ │ URN: 2302963                     │ │
│ │ Status: PENDING                  │ │
│ │ [Review] →                       │ │
│ └──────────────────────────────────┘ │
│                                      │
│ URN Search: [________] [Search]      │
└──────────────────────────────────────┘
                ↓

Application Review Page
┌──────────────────────────────────────┐
│ Student: Arsh Kumar (2302963)        │
│ Application #: APP-2024-001          │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ Student Submitted Activities     │ │
│ │ • Section A: 10/10               │ │
│ │ • Section B+C: 45/60             │ │
│ │ • All activities with proofs     │ │
│ └──────────────────────────────────┘ │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ Section D: Continuous Evaluation │ │
│ │ Marks (0-15): [___]              │ │
│ │ Comments: [________________]     │ │
│ └──────────────────────────────────┘ │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ Section E: Aptitude/Competitive  │ │
│ │ Marks (0-15): [___]              │ │
│ │ Comments: [________________]     │ │
│ └──────────────────────────────────┘ │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ Total Marks Summary              │ │
│ │ A: 10 | B+C: 45 | D: 12 | E: 13  │ │
│ │ Total: 80/100                    │ │
│ └──────────────────────────────────┘ │
│                                      │
│ Overall Comments: [____________]     │
│                                      │
│ [Reject]  [Request Changes] [Approve]│
└──────────────────────────────────────┘
                ↓

Update Database
┌──────────────────────────────────────┐
│ • Save Section D & E marks           │
│ • Calculate total marks              │
│ • Update status (APPROVED/REJECTED)  │
│ • Set mentorReviewedAt timestamp     │
│ • Save mentor comments               │
└──────────────────────────────────────┘
                ↓

Notify Student
┌──────────────────────────────────────┐
│ • Email notification                 │
│ • Dashboard update                   │
│ • Show final marks                   │
│ • Show mentor feedback               │
└──────────────────────────────────────┘
```

---

## Data Flow

```
┌─────────────┐
│   STUDENT   │
└──────┬──────┘
       │ Fills Form (Steps 1-7)
       │ Sections A, B, C
       ↓
┌─────────────────────┐
│   APPLICATION       │
│   ┌─────────────┐   │
│   │ Section A   │ ✅ Student fills
│   │ Section B   │ ✅ Student fills
│   │ Section C   │ ✅ Student fills
│   │ Section D   │ ⏳ Mentor fills
│   │ Section E   │ ⏳ Mentor fills
│   └─────────────┘   │
│   Status: PENDING   │
└──────┬──────────────┘
       │
       │ Assigned to
       ↓
┌─────────────┐
│   MENTOR    │
└──────┬──────┘
       │ Reviews Application
       │ Assigns Section D & E marks
       │ Approves/Rejects
       ↓
┌─────────────────────┐
│   APPLICATION       │
│   ┌─────────────┐   │
│   │ Section A   │ ✅ 10 marks
│   │ Section B+C │ ✅ 45 marks (combined)
│   │ Section D   │ ✅ 12 marks (mentor)
│   │ Section E   │ ✅ 13 marks (mentor)
│   └─────────────┘   │
│   Total: 80/100     │
│   Status: APPROVED  │
└──────┬──────────────┘
       │
       │ Notification
       ↓
┌─────────────┐
│   STUDENT   │
│ Views Result│
└─────────────┘
```

---

## Marks Breakdown

```
┌─────────────────────────────────────────────────────────────┐
│                    MARKS DISTRIBUTION                        │
└─────────────────────────────────────────────────────────────┘

Section A: Conduct (10 marks)
├─ Filled by: Student
├─ Verified by: Mentor
└─ Marks: 10 (if no disciplinary action)

Section B: Co-Curricular (Max 60 marks)
├─ Filled by: Student
├─ Verified by: Mentor
├─ Activities:
│  ├─ Hackathons (60-15 marks)
│  ├─ Projects (5 marks each)
│  ├─ Publications (5-60 marks)
│  ├─ Technical Activities (60-15 marks) ✅ FIXED
│  ├─ Online Courses (weeks × 4 marks)
│  ├─ Startups (60 marks)
│  └─ Memberships (3-7 marks)
└─ Combined with Section C (max 60 total)

Section C: Extra-Curricular (Max 60 marks)
├─ Filled by: Student
├─ Verified by: Mentor
├─ Activities:
│  ├─ Sports (60-15 marks)
│  ├─ Cultural (60-15 marks)
│  ├─ NCC (15-60 marks)
│  ├─ NSS (5-25 marks)
│  └─ SDG (20-60 marks)
└─ Combined with Section B (max 60 total)

Section D: Continuous Evaluation (15 marks) ✅ MOVED TO MENTOR
├─ Filled by: Mentor ONLY
├─ Criteria: Attendance & Participation
└─ Marks: 0-15

Section E: Aptitude/Competitive Exam (15 marks) ✅ MOVED TO MENTOR
├─ Filled by: Mentor ONLY
├─ Criteria:
│  ├─ 1st Year: Induction program
│  ├─ 2nd/3rd Year: Aptitude tests
│  └─ 4th Year: GATE/GRE/CAT
└─ Marks: 0-15

┌─────────────────────────────────────┐
│ TOTAL: 100 MARKS                    │
│ A(10) + B+C(60) + D(15) + E(15)     │
└─────────────────────────────────────┘
```

---

## File Upload Flow (To Be Implemented)

```
Student Uploads File
       ↓
┌─────────────────────┐
│ Validate File       │
│ • Type: PDF/JPG/PNG │
│ • Size: < 5MB       │
└──────┬──────────────┘
       ↓
┌─────────────────────┐
│ Upload to Storage   │
│ • Local: /uploads   │
│ • Cloud: Uploadthing│
└──────┬──────────────┘
       ↓
┌─────────────────────┐
│ Save File Path      │
│ • In database       │
│ • Link to activity  │
└──────┬──────────────┘
       ↓
┌─────────────────────┐
│ Mentor Views File   │
│ • Download/Preview  │
│ • Verify proof      │
└─────────────────────┘
```

---

## Status Flow

```
PENDING
   ↓
   ├─→ UNDER_REVIEW (Mentor opens application)
   │      ↓
   │      ├─→ APPROVED (Mentor approves)
   │      │      ↓
   │      │   [FINAL]
   │      │
   │      ├─→ REJECTED (Mentor rejects)
   │      │      ↓
   │      │   [FINAL]
   │      │
   │      └─→ CHANGES_REQUESTED (Mentor requests changes)
   │             ↓
   │          PENDING (Student resubmits)
   │             ↓
   └─────────────┘
```

---

**Legend:**
- ✅ Implemented
- ⏳ To Be Implemented
- 🔄 In Progress
- ❌ Not Started

**Last Updated:** Context Transfer Session
