# Database Connection Issue - Fix Guide

## 🔴 PROBLEM

Error: `(ENOTFOUND) tenant/user postgres.saqtotydlexrhbfibsxg not found`

This means your Supabase database is not accessible.

---

## 🔍 POSSIBLE CAUSES

### 1. Supabase Project Paused (Most Likely)
**Free tier projects pause after 7 days of inactivity**

**How to Fix:**
1. Go to https://supabase.com/dashboard
2. Find your project: `saqtotydlexrhbfibsxg`
3. If you see "Paused" status, click **"Resume"** or **"Restore"**
4. Wait 2-3 minutes for database to wake up
5. Restart the dev server: `npm run dev`

---

### 2. Connection String Changed
**Supabase might have changed your connection details**

**How to Fix:**
1. Go to https://supabase.com/dashboard
2. Open your project
3. Go to **Settings** → **Database**
4. Copy the new **Connection Pooling** string
5. Update `.env` file with new `DATABASE_URL`
6. Restart server

---

### 3. Network/DNS Issue
**Temporary connection problem**

**How to Fix:**
1. Check your internet connection
2. Try accessing https://aws-1-ap-south-1.pooler.supabase.com in browser
3. Wait a few minutes and try again
4. Restart your computer if issue persists

---

## ✅ QUICK FIX (Recommended)

### Step 1: Check Supabase Dashboard

```
1. Open: https://supabase.com/dashboard
2. Login with your account
3. Find project: saqtotydlexrhbfibsxg
4. Check status (Active/Paused)
```

### Step 2: Resume Project (if paused)

```
1. Click on your project
2. Look for "Resume" or "Restore" button
3. Click it and wait 2-3 minutes
4. Database will wake up
```

### Step 3: Verify Connection

```bash
# Test connection
npm run db:push

# If successful, restart server
npm run dev
```

---

## 🔧 ALTERNATIVE: Get New Connection String

If resuming doesn't work, get a fresh connection string:

### Step 1: Get Connection String

1. Go to Supabase Dashboard
2. Open your project
3. Go to **Settings** → **Database**
4. Scroll to **Connection string**
5. Select **Connection pooling**
6. Copy the string (it will look like):
   ```
   postgresql://postgres.xxx:password@aws-1-ap-south-1.pooler.supabase.com:6543/postgres
   ```

### Step 2: Update .env File

Replace in `.env`:

```env
# Old (not working)
DATABASE_URL="postgresql://postgres.saqtotydlexrhbfibsxg:Arsh%40%235911%23@aws-1-ap-south-1.pooler.supabase.com:5432/postgres"

# New (from dashboard)
DATABASE_URL="YOUR_NEW_CONNECTION_STRING_HERE"
```

### Step 3: Restart Server

```bash
# Stop current server (Ctrl+C)
# Start again
npm run dev
```

---

## 🆘 IF NOTHING WORKS

### Option 1: Create New Supabase Project

1. Go to https://supabase.com/dashboard
2. Click **"New Project"**
3. Fill details:
   - Name: mentor-portal
   - Database Password: (choose strong password)
   - Region: Asia South (Mumbai)
4. Wait for project to be created (2-3 minutes)
5. Get connection string from Settings → Database
6. Update `.env` file
7. Run migrations:
   ```bash
   npm run db:push
   npm run db:seed
   ```

### Option 2: Use Local PostgreSQL

Install PostgreSQL locally:

1. Download: https://www.postgresql.org/download/windows/
2. Install with default settings
3. Create database:
   ```sql
   CREATE DATABASE mentor_portal;
   ```
4. Update `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:your_password@localhost:5432/mentor_portal"
   ```
5. Run migrations:
   ```bash
   npm run db:push
   npm run db:seed
   ```

---

## 📝 CURRENT STATUS

**Error:** Database connection refused  
**Cause:** Supabase project likely paused  
**Solution:** Resume project from dashboard  
**Time to fix:** 2-5 minutes  

---

## ✅ VERIFICATION STEPS

After fixing, verify everything works:

### 1. Test Database Connection

```bash
npm run db:push
```

**Expected:** ✅ "Your database is now in sync with your Prisma schema"

### 2. Test Login

```
1. Go to http://localhost:3000/login
2. Try logging in with:
   - URN: MENTOR001
   - Password: mentor123
```

**Expected:** ✅ Redirects to mentor dashboard

### 3. Test Registration

```
1. Go to http://localhost:3000/register
2. Fill student registration form
3. Submit
```

**Expected:** ✅ "Registration successful"

---

## 🎯 MOST LIKELY SOLUTION

**99% of the time, this is the fix:**

1. Go to https://supabase.com/dashboard
2. Click on your project
3. Click **"Resume"** button
4. Wait 2-3 minutes
5. Restart dev server: `npm run dev`
6. Try login again

**That's it!** 🎉

---

## 📞 NEED HELP?

If you're still stuck:

1. Check Supabase status: https://status.supabase.com
2. Check your Supabase project logs
3. Try creating a new Supabase project
4. Share the exact error message

---

**Last Updated:** Continuation Session  
**Status:** Waiting for database to be resumed
