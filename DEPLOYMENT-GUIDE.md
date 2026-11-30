# 🚀 Deployment Guide - Mentor Portal

## Option 1: Vercel (Recommended - Easiest)

Vercel is the best platform for Next.js apps. It's made by the creators of Next.js and offers:
- ✅ Zero configuration
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Automatic deployments from GitHub
- ✅ Free tier (perfect for this project)

### Step-by-Step Deployment to Vercel

#### 1. Create Vercel Account
1. Go to: https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub

#### 2. Import Your Project
1. After login, click "Add New..." → "Project"
2. Find and select your repository: `Arshkareer/TR-103`
3. Click "Import"

#### 3. Configure Project
Vercel will auto-detect Next.js. Configure the following:

**Framework Preset**: `Next.js` (auto-detected)
**Root Directory**: `mentor-portal` (if your project is in a subfolder)
**Build Command**: `npm run build` (default)
**Output Directory**: `.next` (default)

#### 4. Add Environment Variables
Click "Environment Variables" and add these:

```
DATABASE_URL=postgresql://postgres.saqtotydlexrhbfibsxg:Arsh@%235911%23@aws-1-ap-south-1.pooler.supabase.com:5432/postgres

DIRECT_URL=postgresql://postgres.saqtotydlexrhbfibsxg:Arsh@%235911%23@aws-1-ap-south-1.pooler.supabase.com:5432/postgres

AUTH_SECRET=your-production-secret-key-change-this

NEXTAUTH_SECRET=your-production-secret-key-change-this

NEXTAUTH_URL=https://your-app-name.vercel.app

AUTH_URL=https://your-app-name.vercel.app
```

**Important**: 
- Replace `your-production-secret-key-change-this` with a secure random string
- Replace `https://your-app-name.vercel.app` with your actual Vercel URL (you'll get this after first deployment)

**To generate a secure secret**:
```bash
openssl rand -base64 32
```

Or use this online: https://generate-secret.vercel.app/32

#### 5. Deploy
1. Click "Deploy"
2. Wait 2-3 minutes for build to complete
3. You'll get a URL like: `https://your-app-name.vercel.app`

#### 6. Update Environment Variables
After first deployment:
1. Go to your project settings
2. Update `NEXTAUTH_URL` and `AUTH_URL` with your actual Vercel URL
3. Redeploy

#### 7. Run Database Migrations
Vercel doesn't run migrations automatically. You need to run them locally pointing to production:

```bash
# In your local project
npx prisma migrate deploy

# Then seed the database (optional, if not done yet)
npx tsx prisma/seed.ts
```

---

## Option 2: Railway (Alternative)

Railway is another great option with built-in database support.

### Steps:

1. Go to: https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select `Arshkareer/TR-103`
5. Railway will auto-detect Next.js
6. Add environment variables (same as above)
7. Deploy!

**Advantages**:
- Can host database and app together
- Simple pricing
- Good for full-stack apps

---

## Option 3: Netlify

1. Go to: https://netlify.com
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select `Arshkareer/TR-103`
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Add environment variables
7. Deploy!

---

## 🔐 Security Checklist Before Deployment

### ✅ Must Do:

1. **Generate New AUTH_SECRET**
   ```bash
   openssl rand -base64 32
   ```
   Use this value for both `AUTH_SECRET` and `NEXTAUTH_SECRET`

2. **Update NEXTAUTH_URL**
   - Change from `http://localhost:3000` to your production URL
   - Example: `https://mentor-portal.vercel.app`

3. **Check .gitignore**
   - Ensure `.env` is in `.gitignore` ✅ (already done)
   - Never commit database credentials

4. **Supabase Database**
   - Your current database will work in production
   - Consider upgrading to paid plan for better uptime
   - Enable connection pooling if needed

5. **Update CORS Settings (if needed)**
   - Most platforms handle this automatically

---

## 📊 Post-Deployment Checklist

After deployment, test these:

### ✅ Core Functionality:
- [ ] Home page loads
- [ ] Student registration works
- [ ] Student login works
- [ ] Mentor login works (MENTOR001/mentor123)
- [ ] Dean login works (DEAN001/dean123)
- [ ] Application submission works
- [ ] Mentor review works
- [ ] Dean approval works
- [ ] Database connection stable

### ✅ Performance:
- [ ] Pages load within 3 seconds
- [ ] No console errors
- [ ] All images load
- [ ] Forms submit successfully

### ✅ Security:
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] Environment variables not exposed
- [ ] Database credentials secure

---

## 🐛 Common Deployment Issues

### Issue 1: Build Fails
**Error**: `Type error: ...`

**Solution**:
```bash
# Run locally first
npm run build

# Fix any TypeScript errors
# Then push to GitHub
git add .
git commit -m "Fix build errors"
git push
```

### Issue 2: Database Connection Error
**Error**: `Can't reach database server`

**Solution**:
- Check if Supabase database is active (not paused)
- Verify DATABASE_URL is correct in Vercel environment variables
- Use connection pooling URL for Vercel

### Issue 3: Authentication Not Working
**Error**: `NEXTAUTH_URL` mismatch

**Solution**:
- Update `NEXTAUTH_URL` to match your Vercel URL exactly
- Include `https://` protocol
- Redeploy after updating

### Issue 4: Prisma Client Error
**Error**: `PrismaClient is unable to run in browser`

**Solution**:
- Run `npx prisma generate` locally
- Push to GitHub
- Redeploy

---

## 🎯 Recommended: Vercel Deployment

**Why Vercel?**
1. ✅ Made for Next.js (zero config)
2. ✅ Free tier is generous
3. ✅ Automatic deployments from GitHub
4. ✅ Easy to manage environment variables
5. ✅ Excellent performance and CDN
6. ✅ Built-in preview deployments
7. ✅ HTTPS by default

**Cost**: FREE for personal projects!

---

## 📱 After Deployment

### Share Your App:
1. Get your Vercel URL: `https://your-app.vercel.app`
2. Share with mentors and students
3. Update documentation with production URL

### Monitor:
- Vercel Dashboard for analytics
- Check error logs in Vercel console
- Monitor Supabase database usage

### Maintain:
- Push updates to GitHub → Auto-deploys to Vercel
- Keep dependencies updated
- Monitor database storage

---

## 🔗 Useful Links

- **Vercel**: https://vercel.com
- **Vercel Docs**: https://vercel.com/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **Supabase Docs**: https://supabase.com/docs
- **Prisma Deployment**: https://www.prisma.io/docs/guides/deployment

---

## 💡 Pro Tips

1. **Custom Domain** (Optional)
   - Buy domain from Namecheap, GoDaddy, etc.
   - Add to Vercel: Settings → Domains
   - Update NEXTAUTH_URL to custom domain

2. **Environment Variables per Environment**
   - Vercel supports: Production, Preview, Development
   - Set different values for each environment

3. **Enable Analytics**
   - Vercel Analytics (free)
   - Track page views and performance

4. **Set up Monitoring**
   - Use Vercel's built-in monitoring
   - Set up error tracking (Sentry, etc.)

---

## 🚀 Quick Start (TL;DR)

1. Go to: https://vercel.com
2. Sign up with GitHub
3. Import repository: `Arshkareer/TR-103`
4. Add environment variables from `.env`
5. Change `AUTH_SECRET` to a new random string
6. Click "Deploy"
7. Update `NEXTAUTH_URL` after deployment
8. Done! 🎉

**Your app will be live at**: `https://your-project-name.vercel.app`

---

**Ready to deploy? Follow the steps above!** 🚀
