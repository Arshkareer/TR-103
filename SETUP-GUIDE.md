# Complete Setup Guide - Mentor-Student Portal

## Step-by-Step Setup for Beginners

### Step 1: Install PostgreSQL Database

You have two options:

#### Option A: Use Supabase (Recommended - Free & Easy)

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub or email
4. Click "New Project"
5. Fill in:
   - Name: `mentor-portal`
   - Database Password: (create a strong password and SAVE IT)
   - Region: Choose closest to you
6. Wait 2-3 minutes for project to be created
7. Go to **Settings** → **Database**
8. Find "Connection string" → "URI"
9. Copy the connection string (looks like: `postgresql://postgres:[YOUR-PASSWORD]@...`)
10. Replace `[YOUR-PASSWORD]` with your actual password

#### Option B: Install PostgreSQL Locally

**Windows:**
1. Download from [https://www.postgresql.org/download/windows/](https://www.postgresql.org/download/windows/)
2. Run installer
3. Remember the password you set for `postgres` user
4. Keep default port: 5432

**Mac:**
```bash
brew install postgresql
brew services start postgresql
```

**Linux:**
```bash
sudo apt-get install postgresql
sudo service postgresql start
```

### Step 2: Configure Environment Variables

1. Open the `.env` file in your project
2. Update the `DATABASE_URL`:

**For Supabase:**
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@db.xxxxx.supabase.co:5432/postgres"
```

**For Local PostgreSQL:**
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/mentor_portal?schema=public"
```

3. Generate a secure secret for NextAuth:

**Windows (PowerShell):**
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Mac/Linux:**
```bash
openssl rand -base64 32
```

4. Copy the output and update `.env`:
```env
NEXTAUTH_SECRET="paste_the_generated_secret_here"
```

### Step 3: Install Dependencies

Open terminal in project folder and run:

```bash
npm install
```

Wait for all packages to install (may take 2-3 minutes).

### Step 4: Setup Database

Run these commands one by one:

```bash
# Generate Prisma Client
npm run db:generate

# Create database tables
npm run db:push

# Add sample data (mentors, dean, admin)
npm run db:seed
```

You should see:
```
✅ Created mentor: Dr. Vandna Sharma
✅ Created mentor: Prof. Rajesh Kumar
✅ Created mentor: Dr. Priya Singh
✅ Created mentor: Prof. Amit Verma
✅ Created dean: Dr. Suresh Patel
✅ Created admin: System Admin
🎉 Seed completed successfully!
```

### Step 5: Run the Application

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
✓ Ready in 2.5s
```

### Step 6: Test the Application

1. Open browser and go to: [http://localhost:3000](http://localhost:3000)

2. **Test Student Registration:**
   - Click "Register as Student"
   - Fill in the form:
     - Name: Your Name
     - URN: 2021001
     - CRN: CR2021001
     - Branch: CSE
     - Department: Computer Science
     - Section: A
     - Mentor: Select "Dr. Vandna Sharma"
     - Password: student123
   - Click "Register"
   - You should be redirected to login

3. **Test Student Login:**
   - URN: `2021001`
   - Password: `student123`
   - Click "Login"
   - You should see Student Dashboard

4. **Test Mentor Login:**
   - Logout (if logged in)
   - URN: `MENTOR001`
   - Password: `mentor123`
   - You should see Mentor Dashboard

5. **Test Dean Login:**
   - Logout
   - URN: `DEAN001`
   - Password: `dean123`
   - You should see Dean Dashboard

## Common Issues & Solutions

### Issue 1: "Cannot connect to database"

**Solution:**
- Check if PostgreSQL is running
- Verify DATABASE_URL in `.env` is correct
- For Supabase: Check if password is correct
- For Local: Check if PostgreSQL service is running

### Issue 2: "Prisma Client not generated"

**Solution:**
```bash
npm run db:generate
```

### Issue 3: "Table does not exist"

**Solution:**
```bash
npm run db:push
```

### Issue 4: "No mentors in dropdown"

**Solution:**
```bash
npm run db:seed
```

### Issue 5: "Port 3000 already in use"

**Solution:**
```bash
# Kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

Or use a different port:
```bash
PORT=3001 npm run dev
```

### Issue 6: "Module not found"

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## Verify Everything is Working

### Checklist:
- [ ] Database connection successful
- [ ] Can access http://localhost:3000
- [ ] Can register as student
- [ ] Can login as student
- [ ] Can login as mentor (MENTOR001 / mentor123)
- [ ] Can login as dean (DEAN001 / dean123)
- [ ] Student dashboard shows correctly
- [ ] Mentor dashboard shows correctly

## Next Steps After Setup

1. **Customize Mentors:**
   - Edit `prisma/seed.ts`
   - Add your actual mentors
   - Run `npm run db:seed` again

2. **Customize Certificate Categories:**
   - Edit `lib/marks-config.ts`
   - Add/modify activity types and marks

3. **Deploy to Production:**
   - See DEPLOYMENT.md (coming soon)

## Getting Help

If you're stuck:

1. Check the error message in terminal
2. Check browser console (F12 → Console tab)
3. Verify all environment variables in `.env`
4. Make sure database is accessible
5. Try restarting the dev server

## Database Management

### View Database (Prisma Studio)

```bash
npx prisma studio
```

This opens a GUI at http://localhost:5555 where you can:
- View all tables
- Add/edit/delete records
- See relationships

### Reset Database (Start Fresh)

```bash
# WARNING: This deletes all data!
npx prisma db push --force-reset
npm run db:seed
```

## Development Workflow

1. Make changes to code
2. Save file (auto-reload in browser)
3. Test in browser
4. Check terminal for errors
5. Check browser console for errors

## Production Deployment

Coming soon - will cover:
- Deploying to Vercel
- Setting up production database
- Environment variables for production
- Custom domain setup

---

**Congratulations! Your Mentor-Student Portal is now running! 🎉**
