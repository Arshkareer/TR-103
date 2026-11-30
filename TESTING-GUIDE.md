# Complete Testing Guide - Mentor Portal

## 🚀 Quick Start

**Application URL**: http://localhost:3000

---

## 📋 Test Accounts

### Students
- **Student 1**: Register with URN `2302963` (or any URN)
- **Student 2**: Register with URN `2302988` (or any URN)

### Mentors
| Name | URN | Password | Department |
|------|-----|----------|------------|
| Dr. Vandna | MENTOR001 | mentor123 | Computer Science |
| Dr. Gitanjali | MENTOR002 | mentor123 | Computer Science |
| Dr. Kamaljit Kaur Dhillon | MENTOR003 | mentor123 | Computer Science |
| Dr. Jaspreet Kaur | MENTOR004 | mentor123 | Computer Science |

### Dean
| Name | URN | Password | Role |
|------|-----|----------|------|
| Dr. Akshay Girdhar | DEAN001 | dean123 | Dean (Student Welfare) |

### Admin
| Name | URN | Password | Role |
|------|-----|----------|------|
| System Admin | ADMIN001 | admin123 | Administrator |

---

## 🧪 Complete Workflow Test

### Phase 1: Student Registration & Application Submission

#### Step 1: Register as Student
1. Go to http://localhost:3000
2. Click "Register"
3. Fill in details:
   - Name: `Test Student`
   - URN: `2302999`
   - CRN: `2302999`
   - Branch: `Computer Science`
   - Department: `CSE`
   - Section: `A`
   - Mentor: Select `Dr. Vandna`
   - Password: `student123`
4. Click "Register"
5. You'll be redirected to login

#### Step 2: Login as Student
1. URN: `2302999`
2. Password: `student123`
3. Click "Login"
4. You'll see Student Dashboard

#### Step 3: Fill Application Form
1. Click "New Application" button
2. Fill 7-step form:

**Step 1: Student Info**
- Name: Auto-filled
- URN: Auto-filled
- Branch: `Computer Science`
- Semester: `4th Semester`
- Section: `A`
- Academic Year: `2025-2026`

**Step 2: Section A - Conduct**
- UMC: No
- Misconduct: No
- Other Details: `Good conduct throughout the semester`

**Step 3: Section B Part 1**
- Add Hackathon:
  - Name: `Smart India Hackathon 2025`
  - Level: `National`
  - Position: `Winner`
  - Certificate: `hackathon-cert.pdf`
- Add Project:
  - Title: `AI-Based Student Portal`
  - Description: `Developed a full-stack portal using Next.js`
  - Certificate: `project-cert.pdf`

**Step 4: Section B Part 2**
- Add Technical Activity:
  - Activity: `Workshop on Machine Learning`
  - Organizer: `IEEE Student Chapter`
  - Date: `2025-12-15`
  - Certificate: `workshop-cert.pdf`
- Add Online Course:
  - Course: `Full Stack Web Development`
  - Platform: `Coursera`
  - Certificate: `coursera-cert.pdf`

**Step 5: Section C Part 1**
- Add Sports:
  - Sport: `Cricket`
  - Level: `Inter-College`
  - Achievement: `Runner-up`
  - Certificate: `sports-cert.pdf`

**Step 6: Section C Part 2**
- Add NSS:
  - Activity: `Blood Donation Camp`
  - Hours: `40`
  - Certificate: `nss-cert.pdf`

**Step 7: Review & Submit**
- Review all entries
- Click "Submit Application"
- Note the Application Number (e.g., `APP-2026-XXXX`)

---

### Phase 2: Mentor Review

#### Step 1: Logout and Login as Mentor
1. Logout from student account
2. Login with:
   - URN: `MENTOR001`
   - Password: `mentor123`

#### Step 2: View Pending Applications
1. You'll see Mentor Dashboard
2. Statistics show:
   - Total Applications: 1
   - Pending Review: 1
   - Reviewed: 0
   - Forwarded: 0
3. See the application in "Pending Applications" table

#### Step 3: Review Application
1. Click "Review" button
2. Review all student activities:
   - Section A: Conduct (10 marks)
   - Section B: Co-curricular activities
   - Section C: Extra-curricular activities

#### Step 4: Fill Mentor Sections
**Section D: Continuous Evaluation (0-15 marks)**
- Marks: `12`
- Comments: `Good attendance and active participation in mentoring sessions`

**Section E: Aptitude/Competitive Exam (0-15 marks)**
- Marks: `10`
- Comments: `Performed well in aptitude test conducted in December 2025`

**Overall Comments**
- `Student has shown excellent performance in both academic and co-curricular activities. Recommended for approval.`

#### Step 5: Approve Application
1. Review total marks (should show breakdown)
2. Click "Approve" button
3. See success message
4. Redirected to Mentor Dashboard
5. Application now shows in "Reviewed" section

---

### Phase 3: Dean Final Approval

#### Step 1: Logout and Login as Dean
1. Logout from mentor account
2. Login with:
   - URN: `DEAN001`
   - Password: `dean123`

#### Step 2: View Applications
1. You'll see Dean Dashboard
2. Statistics show:
   - Total Applications: 1
   - Pending Review: 1
   - Rejected: 0
3. See the application in table with:
   - Application Number
   - Student Name & URN
   - Mentor Name
   - Review Date
   - Status: "Approved" (yellow badge)
   - Total Marks: XX/100

#### Step 3: View Application Details
1. Click "View Details" button
2. See comprehensive review page with:
   - **Large Marks Display**: Total marks with breakdown
   - **Mentor's Review**: Mentor name, date, comments
   - **Section A**: Conduct details
   - **Section B**: All co-curricular activities
   - **Section C**: All extra-curricular activities
   - **Section D**: Continuous evaluation marks and comments
   - **Section E**: Aptitude marks and comments
   - **Application History**: Complete status trail

#### Step 4: Provide Final Decision
**Option A: Final Approve**
1. Add Dean's Comments:
   ```
   After thorough review of the application and mentor's recommendation, 
   I am pleased to approve this application. The student has demonstrated 
   excellent performance across all categories.
   ```
2. Click "Final Approve" button
3. See success alert with total marks
4. Redirected to Dean Dashboard
5. Application status changes to "APPROVED" (final)

**Option B: Reject**
1. Add Dean's Comments:
   ```
   After review, I find that the documentation provided is insufficient 
   for some activities. Please resubmit with proper certificates.
   ```
2. Click "Reject Application" button
3. See rejection confirmation
4. Redirected to Dean Dashboard
5. Application status changes to "REJECTED_BY_DEAN" (red badge)

---

## 🔍 Verification Points

### Student Dashboard
- [ ] Shows submitted applications
- [ ] Displays application number
- [ ] Shows current status
- [ ] Shows total marks (after mentor review)

### Mentor Dashboard
- [ ] Shows only applications from assigned students
- [ ] Statistics are accurate
- [ ] Can search by URN
- [ ] Can filter by status
- [ ] Review page shows all student activities
- [ ] Can add Section D & E marks
- [ ] Total marks calculation is correct

### Dean Dashboard
- [ ] Shows all mentor-approved applications
- [ ] Statistics are accurate
- [ ] Can search by URN
- [ ] Can filter by status
- [ ] Review page shows complete details
- [ ] Can see mentor's comments
- [ ] Can provide final approval/rejection
- [ ] Application history is complete

---

## 🎯 Test Scenarios

### Scenario 1: Happy Path (Full Approval)
1. Student submits application ✅
2. Mentor reviews and approves ✅
3. Dean reviews and finally approves ✅
4. Final status: `APPROVED`

### Scenario 2: Mentor Rejection
1. Student submits application ✅
2. Mentor reviews and rejects ❌
3. Final status: `REJECTED_BY_MENTOR`
4. Dean doesn't see this application

### Scenario 3: Dean Rejection
1. Student submits application ✅
2. Mentor reviews and approves ✅
3. Dean reviews and rejects ❌
4. Final status: `REJECTED_BY_DEAN`

### Scenario 4: Multiple Applications
1. Register 3 students with same mentor
2. All submit applications
3. Mentor sees all 3 in dashboard
4. Mentor approves 2, rejects 1
5. Dean sees only 2 approved applications

### Scenario 5: Different Mentors
1. Register students with different mentors
2. Each mentor sees only their students
3. Dean sees all approved applications from all mentors

---

## 🐛 Common Issues & Solutions

### Issue 1: Database Connection Error
**Solution**: 
1. Check if Supabase database is active (not paused)
2. Verify `.env` file has correct DATABASE_URL
3. Restart dev server

### Issue 2: Login Not Working
**Solution**:
1. Verify URN is correct (case-sensitive)
2. Check if user exists in database
3. Run seed script: `npx tsx prisma/seed.ts`

### Issue 3: Application Not Showing in Mentor Dashboard
**Solution**:
1. Verify student is assigned to that mentor
2. Check application status is `SUBMITTED` or `UNDER_REVIEW`
3. Refresh the page

### Issue 4: Dean Can't See Application
**Solution**:
1. Verify mentor has approved the application
2. Check application status is `APPROVED`
3. Refresh the page

### Issue 5: Marks Calculation Wrong
**Solution**:
1. Check Section D marks (0-15)
2. Check Section E marks (0-15)
3. Verify total = Section A + B + C + D + E

---

## 📊 Expected Marks Breakdown

| Section | Description | Max Marks |
|---------|-------------|-----------|
| A | Conduct | 10 |
| B | Co-Curricular Activities | 35 |
| C | Extra-Curricular Activities | 25 |
| D | Continuous Evaluation (Mentor) | 15 |
| E | Aptitude/Competitive Exam (Mentor) | 15 |
| **Total** | | **100** |

---

## 🎓 Role-Based Access

| Feature | Student | Mentor | Dean | Admin |
|---------|---------|--------|------|-------|
| Register | ✅ | ❌ | ❌ | ❌ |
| Submit Application | ✅ | ❌ | ❌ | ❌ |
| View Own Applications | ✅ | ❌ | ❌ | ❌ |
| Review Applications | ❌ | ✅ | ❌ | ❌ |
| Approve/Reject (Mentor) | ❌ | ✅ | ❌ | ❌ |
| Final Approve/Reject | ❌ | ❌ | ✅ | ❌ |
| View All Applications | ❌ | ❌ | ✅ | ✅ |

---

## 🔐 Security Features

1. **Role-Based Access Control**: Each role has specific permissions
2. **Authorization Checks**: API validates user role before processing
3. **Data Isolation**: Mentors see only their students
4. **Audit Trail**: Complete status history with timestamps
5. **Required Fields**: Comments mandatory for transparency
6. **Status Validation**: Applications follow proper workflow

---

## 📝 Notes

- Application numbers are unique and auto-generated (format: `APP-YEAR-RANDOM`)
- All timestamps are in local timezone
- File uploads are stored as file paths (actual upload not implemented)
- Email notifications are not implemented (future enhancement)
- PDF certificate generation is not implemented (future enhancement)

---

## ✅ Testing Checklist

- [ ] Student can register
- [ ] Student can login
- [ ] Student can submit application
- [ ] Student can view submitted applications
- [ ] Mentor can login
- [ ] Mentor can see assigned students' applications
- [ ] Mentor can review application
- [ ] Mentor can add Section D & E marks
- [ ] Mentor can approve application
- [ ] Mentor can reject application
- [ ] Dean can login
- [ ] Dean can see all approved applications
- [ ] Dean can view application details
- [ ] Dean can see mentor's review
- [ ] Dean can provide final approval
- [ ] Dean can reject application
- [ ] Status history is maintained
- [ ] Marks calculation is correct
- [ ] Search functionality works
- [ ] Filter functionality works
- [ ] Logout works for all roles

---

**Last Updated**: June 1, 2026
**Version**: 1.0
**Status**: ✅ Complete and Ready for Testing
