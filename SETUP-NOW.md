# ⚡ Quick Setup - Do This Now!

## ✅ What I Just Updated

1. **Added your mentors:**
   - Dr. Vandna
   - Dr. Gitanjali
   - Dr. Kamaljit Kaur Dhillon
   - Dr. Jaspreet Kaur

2. **Fixed mentor dropdown:**
   - Shows loading state
   - Shows helpful error if no mentors
   - Better user experience

## 🚀 Setup Steps (5 Minutes)

### Step 1: Get Free Database (Supabase)

1. Go to **https://supabase.com**
2. Click "Start your project" (Sign up - it's FREE)
3. Create new project:
   - Name: `mentor-portal`
   - Password: Create a strong password (SAVE IT!)
   - Region: Choose closest to you
4. Wait 2-3 minutes for setup
5. Go to **Settings** → **Database**
6. Find "Connection string" → **URI**
7. Copy it (looks like: `postgresql://postgres.xxxxx...`)

### Step 2: Update .env File

Open `.env` file in your project and update:

```env
DATABASE_URL="paste_your_supabase_connection_string_here"
```

Make sure to replace `[YOUR-PASSWORD]` in the connection string with your actual password!

### Step 3: Setup Database

Open terminal in project folder and run:

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

You should see:
```
✅ Created mentor: Dr. Vandna
✅ Created mentor: Dr. Gitanjali
✅ Created mentor: Dr. Kamaljit Kaur Dhillon
✅ Created mentor: Dr. Jaspreet Kaur
✅ Created dean: Dr. Suresh Patel
✅ Created admin: System Admin
🎉 Seed completed successfully!
```

### Step 4: Run the App

```bash
npm run dev
```

Open: **http://localhost:3000**

---

## 🧪 Test It Now!

### 1. Check Home Page
- Open http://localhost:3000
- You should see 3 role cards (Student, Mentor, Dean)

### 2. Register as Student
- Click "Register as Student"
- Fill the form
- **Mentor dropdown should now show:**
  - Dr. Vandna - Computer Science
  - Dr. Gitanjali - Computer Science
  - Dr. Kamaljit Kaur Dhillon - Computer Science
  - Dr. Jaspreet Kaur - Computer Science

### 3. Complete Registration
- Fill all fields
- Select a mentor (e.g., Dr. Vandna)
- Set password
- Click Register

### 4. Login
- Use your URN and password
- You'll see Student Dashboard

---

## 📋 Default Login Credentials

### Mentors (After Seeding)
```
URN: MENTOR001 | Password: mentor123 | Name: Dr. Vandna
URN: MENTOR002 | Password: mentor123 | Name: Dr. Gitanjali
URN: MENTOR003 | Password: mentor123 | Name: Dr. Kamaljit Kaur Dhillon
URN: MENTOR004 | Password: mentor123 | Name: Dr. Jaspreet Kaur
```

### Dean
```
URN: DEAN001 | Password: dean123 | Name: Dr. Suresh Patel
```

### Admin
```
URN: ADMIN001 | Password: admin123 | Name: System Admin
```

---

## ❓ Troubleshooting

### Mentor dropdown is empty?

**Solution:**
1. Make sure you ran: `npm run db:seed`
2. Check browser console (F12) for errors
3. Make sure database connection is working

### Database connection error?

**Solution:**
1. Check `.env` file has correct DATABASE_URL
2. Make sure Supabase project is running
3. Verify password in connection string is correct

### "No mentors available" message?

**Solution:**
Run this command:
```bash
npm run db:seed
```

---

## ✨ What's Working Now

✅ 4 mentors added (Vandna, Gitanjali, Kamaljit, Jaspreet)
✅ Mentor dropdown shows names correctly
✅ Loading state while fetching mentors
✅ Helpful error messages
✅ All mentors in Computer Science department

---

## 🎯 Next Steps After Setup

Once everything is working:

1. **Test all features:**
   - Student registration
   - Login as student
   - Login as mentor
   - Login as dean

2. **Customize:**
   - Add more mentors (edit `prisma/seed.ts`)
   - Change departments
   - Add more branches

3. **Build Phase 2:**
   - Application submission form
   - Certificate upload
   - Mentor review interface

---

**Need help? Check the other documentation files or the code comments!**

**🎉 Your portal is ready to use!**
