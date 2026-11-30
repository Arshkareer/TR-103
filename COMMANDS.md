# 📝 All Commands - Copy & Paste

## 🚀 Initial Setup (Run Once)

### 1. Setup Database
```bash
npm run db:generate
npm run db:push
npm run db:seed
```

### 2. Start Development Server
```bash
npm run dev
```

Then open: http://localhost:3000

---

## 🔄 Common Commands

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm run start
```

### Generate Prisma Client (After schema changes)
```bash
npm run db:generate
```

### Push Schema to Database (After schema changes)
```bash
npm run db:push
```

### Seed Database (Add sample mentors & accounts)
```bash
npm run db:seed
```

### Reset Database (⚠️ Deletes all data!)
```bash
npx prisma db push --force-reset
npm run db:seed
```

---

## 🔍 Debugging Commands

### View Database in Browser
```bash
npx prisma studio
```
Opens at: http://localhost:5555

### Check Prisma Client
```bash
npm run db:generate
```

### View Database Schema
```bash
npx prisma format
```

---

## 🧹 Cleanup Commands

### Clear Node Modules & Reinstall
```bash
rmdir /s /q node_modules
npm install
```

### Clear Next.js Cache
```bash
rmdir /s /q .next
npm run dev
```

---

## 📦 Package Management

### Install New Package
```bash
npm install package-name
```

### Install Dev Package
```bash
npm install -D package-name
```

### Update All Packages
```bash
npm update
```

---

## 🐛 Troubleshooting Commands

### Port 3000 Already in Use?
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID_NUMBER> /F

# Or use different port
set PORT=3001 && npm run dev
```

### Database Connection Issues?
```bash
# Test connection
npx prisma db pull

# Reset and try again
npx prisma db push --force-reset
npm run db:seed
```

### Prisma Client Not Found?
```bash
npm run db:generate
```

---

## 🎯 Quick Start (Copy All)

If you're starting fresh, copy and run these commands one by one:

```bash
# 1. Generate Prisma client
npm run db:generate

# 2. Create database tables
npm run db:push

# 3. Add sample data (mentors, dean, admin)
npm run db:seed

# 4. Start development server
npm run dev
```

---

## 📊 Database Management

### View All Tables
```bash
npx prisma studio
```

### Export Database Schema
```bash
npx prisma db pull
```

### Migrate Database (Production)
```bash
npx prisma migrate dev --name init
```

---

## 🔐 Environment Variables

Make sure your `.env` file has:

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

---

## ✅ Verification Commands

### Check if Database is Connected
```bash
npx prisma db pull
```

### Check if Mentors Exist
```bash
npx prisma studio
```
Then check the "Mentor" table

### Check Node Version
```bash
node --version
```
Should be 18+ (You have v25.8.0 ✅)

### Check npm Version
```bash
npm --version
```

---

## 🚨 Emergency Reset

If everything is broken, run these:

```bash
# 1. Delete node_modules
rmdir /s /q node_modules

# 2. Delete .next cache
rmdir /s /q .next

# 3. Reinstall
npm install

# 4. Reset database
npx prisma db push --force-reset

# 5. Seed database
npm run db:seed

# 6. Generate Prisma client
npm run db:generate

# 7. Start fresh
npm run dev
```

---

**💡 Tip: Keep this file open while developing!**
