# Quick Start Guide - 5 Minutes Setup

## Prerequisites
- Node.js installed ✅ (You have v25.8.0)
- That's it!

## Step 1: Get a Free Database (2 minutes)

### Option A: Supabase (Recommended)
1. Go to https://supabase.com
2. Sign up (free)
3. Create new project
4. Copy connection string from Settings → Database
5. Paste in `.env` file

### Option B: Skip for now
Use SQLite for testing (we'll add this option)

## Step 2: Setup Database (1 minute)

```bash
# Generate Prisma client
npm run db:generate

# Create tables
npm run db:push

# Add sample mentors
npm run db:seed
```

## Step 3: Run the App (30 seconds)

```bash
npm run dev
```

Open http://localhost:3000

## Step 4: Test It (1 minute)

### Register as Student
1. Click "Register as Student"
2. Fill form:
   - Name: Test Student
   - URN: 2021001
   - CRN: CR2021001
   - Branch: CSE
   - Section: A
   - Mentor: Dr. Vandna Sharma
   - Password: test123
3. Click Register

### Login
- URN: 2021001
- Password: test123

### Test Mentor Login
- URN: MENTOR001
- Password: mentor123

### Test Dean Login
- URN: DEAN001
- Password: dean123

## Done! 🎉

Your portal is running!

## What's Working Now

✅ Student registration
✅ Login (all roles)
✅ Student dashboard
✅ Mentor dashboard (basic)
✅ Dean dashboard (basic)
✅ Database with relationships
✅ Smart routing (students → assigned mentor)

## What's Next

🔄 Application submission form
🔄 Certificate upload
🔄 Mentor review interface
🔄 Dean approval interface
🔄 Application tracking
🔄 Email notifications

## Need Help?

Check these files:
- `README.md` - Full documentation
- `SETUP-GUIDE.md` - Detailed setup
- `PROJECT-SUMMARY.md` - What we built
- `TECH-STACK.md` - Technologies used

## Common Issues

**Can't connect to database?**
- Check `.env` file
- Make sure DATABASE_URL is correct

**No mentors in dropdown?**
- Run: `npm run db:seed`

**Port 3000 in use?**
- Run: `PORT=3001 npm run dev`

---

**That's it! You're ready to go! 🚀**
