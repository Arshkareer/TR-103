# Updated Application Workflow

## 🔄 New Workflow (3-Step Approval Process)

```
1. STUDENT SUBMITS
   ↓
   Status: SUBMITTED
   ↓
2. MENTOR REVIEWS
   ↓
   Option A: Approve by Mentor → Status: APPROVED_BY_MENTOR
   Option B: Forward to Dean → Status: FORWARDED_TO_DEAN
   Option C: Reject → Status: REJECTED_BY_MENTOR
   ↓
3. DEAN REVIEWS (only if FORWARDED_TO_DEAN)
   ↓
   Option A: Final Approve → Status: APPROVED ✅
   Option B: Reject → Status: REJECTED_BY_DEAN ❌
```

---

## 📊 Status Meanings

| Status | Description | Who Can See | Next Action |
|--------|-------------|-------------|-------------|
| **SUBMITTED** | Student submitted application | Student, Mentor | Mentor reviews |
| **APPROVED_BY_MENTOR** | Mentor approved, not forwarded yet | Student, Mentor | Mentor can forward to dean |
| **FORWARDED_TO_DEAN** | Mentor forwarded to dean | Student, Mentor, Dean | Dean reviews |
| **APPROVED** | Dean finally approved | Everyone | Complete ✅ |
| **REJECTED_BY_MENTOR** | Mentor rejected | Student, Mentor | End ❌ |
| **REJECTED_BY_DEAN** | Dean rejected | Everyone | End ❌ |

---

## 👨‍🏫 Mentor Actions

### Review Application
1. Login as mentor
2. Go to dashboard
3. Click "Review" on pending application
4. Fill Section D marks (0-15)
5. Fill Section E marks (0-15)
6. Add comments

### Three Options:

#### Option 1: Approve by Mentor
- Click "Approve by Mentor" button (Blue)
- Status becomes: **APPROVED_BY_MENTOR**
- Message: "Application Approved by Mentor! You can now forward this to Dean for final approval."
- Application stays in mentor dashboard
- Mentor can later forward to dean

#### Option 2: Forward to Dean
- Click "Forward to Dean" button (Green)
- Status becomes: **FORWARDED_TO_DEAN**
- Message: "Application Forwarded to Dean! The Dean will review and provide final approval."
- Application appears in dean dashboard
- Mentor can see it in "Forwarded to Dean" section

#### Option 3: Reject
- Click "Reject" button (Red)
- Status becomes: **REJECTED_BY_MENTOR**
- Message: "Application Rejected. The student will be notified with your feedback."
- Application ends here

---

## 👨‍💼 Dean Actions

### View Applications
- Dean dashboard shows only applications with status: **FORWARDED_TO_DEAN**
- Dean can also see history of **APPROVED** and **REJECTED_BY_DEAN**

### Review Application
1. Login as dean
2. Go to dashboard
3. Click "View Details" on forwarded application
4. Review all sections and mentor's evaluation
5. Add dean's comments (required)

### Two Options:

#### Option 1: Final Approve
- Click "Final Approve" button (Green)
- Status becomes: **APPROVED** (final)
- Message: "Application Finally Approved! Student will be notified."
- Application complete ✅

#### Option 2: Reject
- Click "Reject Application" button (Red)
- Status becomes: **REJECTED_BY_DEAN**
- Message: "Application Rejected by Dean. The student and mentor will be notified with your feedback."
- Application ends ❌

---

## 👨‍🎓 Student View

### Status Tracking

Students can see their application status on their dashboard:

| Status Display | Meaning |
|----------------|---------|
| **Submitted** | Application submitted, waiting for mentor review |
| **Approved By Mentor** | Mentor approved, waiting to be forwarded to dean |
| **Forwarded To Dean** | Sent to dean for final approval |
| **Approved** | Finally approved by dean ✅ |
| **Rejected By Mentor** | Rejected by mentor ❌ |
| **Rejected By Dean** | Rejected by dean ❌ |

---

## 📈 Dashboard Statistics

### Mentor Dashboard
- **Total Applications**: All applications from assigned students
- **Pending Review**: SUBMITTED or UNDER_REVIEW
- **Approved by Mentor**: APPROVED_BY_MENTOR (not forwarded yet)
- **Forwarded to Dean**: FORWARDED_TO_DEAN, APPROVED, REJECTED_BY_DEAN

### Dean Dashboard
- **Total Applications**: All forwarded applications
- **Pending Review**: FORWARDED_TO_DEAN (awaiting dean approval)
- **Approved**: APPROVED (finally approved by dean)
- **Rejected**: REJECTED_BY_DEAN

---

## 🎨 Color Coding

### Status Badges

| Status | Color | Badge |
|--------|-------|-------|
| SUBMITTED | Blue | 🔵 |
| UNDER_REVIEW | Yellow | 🟡 |
| APPROVED_BY_MENTOR | Green | 🟢 |
| FORWARDED_TO_DEAN | Purple | 🟣 |
| APPROVED (Final) | Emerald | 💚 |
| REJECTED_BY_MENTOR | Red | 🔴 |
| REJECTED_BY_DEAN | Red | 🔴 |

### Button Colors

**Mentor Review Page:**
- Cancel: Gray
- Reject: Red
- Approve by Mentor: Blue
- Forward to Dean: Green

**Dean Review Page:**
- Cancel: Gray
- Reject Application: Red
- Final Approve: Green

---

## 🧪 Testing Workflow

### Complete Flow Test:

1. **Student Submits**
   ```
   - Login as student
   - Fill and submit application
   - Status: SUBMITTED
   ```

2. **Mentor Approves**
   ```
   - Login as mentor (MENTOR001/mentor123)
   - Review application
   - Fill Section D & E marks
   - Click "Approve by Mentor"
   - Status: APPROVED_BY_MENTOR
   - Verify: Application shows in mentor dashboard with green badge
   ```

3. **Mentor Forwards to Dean**
   ```
   - Go back to same application
   - Click "Forward to Dean"
   - Status: FORWARDED_TO_DEAN
   - Verify: Application shows in dean dashboard
   ```

4. **Dean Final Approval**
   ```
   - Login as dean (DEAN001/dean123)
   - View application details
   - Add dean's comments
   - Click "Final Approve"
   - Status: APPROVED (final)
   - Verify: Student can see "Approved" status
   ```

---

## ✅ Key Improvements

1. **Two-Step Mentor Process**: Mentor can approve first, then forward separately
2. **Clear Status Messages**: Each status has clear meaning
3. **Better Tracking**: Students can track exactly where their application is
4. **Dean Only Sees Forwarded**: Dean dashboard only shows applications explicitly forwarded by mentors
5. **Color-Coded Statuses**: Easy visual identification of application state
6. **Proper Workflow**: No application reaches dean without explicit mentor action

---

## 🔐 Security & Validation

- Mentor can only review applications from assigned students
- Dean can only review applications with status FORWARDED_TO_DEAN
- All status changes are logged in status history
- Comments are required for rejections
- Marks validation (0-15 for sections D & E)

---

**Date Updated**: June 1, 2026  
**Version**: 2.0  
**Status**: ✅ Implemented and Ready for Testing
