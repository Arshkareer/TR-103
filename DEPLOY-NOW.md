# 🚀 Deploy NOW - Quick Guide

## Step 1: Go to Vercel ⏱️ 2 minutes

1. **Open**: https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel

---

## Step 2: Import Project ⏱️ 1 minute

1. Click **"Add New..."** → **"Project"**
2. Find: **`Arshkareer/TR-103`**
3. Click **"Import"**

---

## Step 3: Configure ⏱️ 3 minutes

### Root Directory:
- If asked, set to: `mentor-portal`

### Environment Variables:
Click **"Environment Variables"** and add these **5 variables**:

```bash
# 1. Database URL (from your .env file)
DATABASE_URL
postgresql://postgres.saqtotydlexrhbfibsxg:Arsh@%235911%23@aws-1-ap-south-1.pooler.supabase.com:5432/postgres

# 2. Direct URL (same as above)
DIRECT_URL
postgresql://postgres.saqtotydlexrhbfibsxg:Arsh@%235911%23@aws-1-ap-south-1.pooler.supabase.com:5432/postgres

# 3. AUTH_SECRET (generate new one!)
AUTH_SECRET
[Generate at: https://generate-secret.vercel.app/32]

# 4. NEXTAUTH_SECRET (same as AUTH_SECRET)
NEXTAUTH_SECRET
[Same value as AUTH_SECRET]

# 5. NEXTAUTH_URL (will update after deployment)
NEXTAUTH_URL
https://your-app-name.vercel.app
```

---

## Step 4: Deploy ⏱️ 2 minutes

1. Click **"Deploy"**
2. Wait for build (2-3 minutes)
3. You'll get a URL like: `https://tr-103.vercel.app`

---

## Step 5: Update Auth URL ⏱️ 1 minute

1. Copy your Vercel URL (e.g., `https://tr-103.vercel.app`)
2. Go to: **Settings** → **Environment Variables**
3. Edit `NEXTAUTH_URL`:
   - Change to your actual Vercel URL
   - Example: `https://tr-103.vercel.app`
4. Click **"Redeploy"** in Deployments tab

---

## Step 6: Test ⏱️ 2 minutes

Open your app and test:

✅ Login as Mentor:
- URN: `MENTOR001`
- Password: `mentor123`

✅ Login as Dean:
- URN: `DEAN001`
- Password: `dean123`

✅ Register as Student and test workflow

---

## 🎉 Done!

**Your app is LIVE**: `https://your-app.vercel.app`

**Total Time**: ~10 minutes

---

## 🔐 Generate Secure Secret

**Option 1 - Online**:
https://generate-secret.vercel.app/32

**Option 2 - Command Line**:
```bash
openssl rand -base64 32
```

Copy the generated string and use for both `AUTH_SECRET` and `NEXTAUTH_SECRET`

---

## 🐛 If Something Fails

### Build Error?
- Check error message in Vercel logs
- Run `npm run build` locally to test
- Fix errors and push to GitHub

### Database Connection Error?
- Verify DATABASE_URL is correct
- Check if Supabase database is active (not paused)
- Resume database: https://supabase.com/dashboard

### Authentication Not Working?
- Verify `NEXTAUTH_URL` matches your Vercel URL exactly
- Include `https://` protocol
- Redeploy after updating

---

## 📱 After Successful Deployment

### Share Your App:
- Send URL to mentors and students
- Update documentation

### Monitor:
- Check Vercel dashboard for analytics
- Monitor database usage in Supabase

### Next Steps:
- Add custom domain (optional)
- Enable Vercel Analytics
- Set up monitoring

---

## 🔗 Important Links

- **Your GitHub Repo**: https://github.com/Arshkareer/TR-103
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Supabase Dashboard**: https://supabase.com/dashboard
- **Generate Secret**: https://generate-secret.vercel.app/32

---

**Ready? Let's deploy! 🚀**

Go to: https://vercel.com
