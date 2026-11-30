# Complete Tech Stack Documentation

## Overview

This document explains every technology used in the Mentor-Student Portal and why we chose it.

---

## Frontend Technologies

### 1. Next.js 14 (App Router)
**What it is**: A React framework for building web applications

**Why we chose it**:
- ✅ Combines frontend and backend in one project
- ✅ Built-in API routes (no separate backend needed)
- ✅ Server-side rendering for better SEO
- ✅ File-based routing (easy to understand)
- ✅ Automatic code splitting
- ✅ Great developer experience
- ✅ Free hosting on Vercel

**Alternatives considered**:
- ❌ MERN Stack: More complex, two separate projects
- ❌ Create React App: No backend, no SSR
- ❌ Vue.js/Nuxt: Smaller ecosystem

**Usage in project**:
```
app/
├── page.tsx          → Home page (/)
├── login/page.tsx    → Login page (/login)
├── register/page.tsx → Register page (/register)
└── api/              → Backend API routes
```

---

### 2. TypeScript
**What it is**: JavaScript with type safety

**Why we chose it**:
- ✅ Catches errors before runtime
- ✅ Better IDE autocomplete
- ✅ Self-documenting code
- ✅ Easier refactoring
- ✅ Industry standard

**Example**:
```typescript
// TypeScript catches this error:
const user: User = {
  urn: "2021001",
  name: "John",
  // Error: Missing required field 'role'
}

// JavaScript would fail at runtime
```

**Alternatives considered**:
- ❌ JavaScript: No type safety, more bugs

---

### 3. Tailwind CSS
**What it is**: Utility-first CSS framework

**Why we chose it**:
- ✅ Fast development
- ✅ No CSS file management
- ✅ Consistent design
- ✅ Responsive by default
- ✅ Small bundle size
- ✅ Easy to customize

**Example**:
```tsx
// Instead of writing CSS:
<button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
  Login
</button>

// No separate CSS file needed!
```

**Alternatives considered**:
- ❌ Bootstrap: Heavier, less customizable
- ❌ Material-UI: Too opinionated
- ❌ Plain CSS: Time-consuming

---

### 4. React Hook Form
**What it is**: Form library for React

**Why we chose it**:
- ✅ Better performance (less re-renders)
- ✅ Easy validation
- ✅ Works with Zod
- ✅ Less boilerplate code

**Usage**:
```typescript
const { register, handleSubmit } = useForm()

<input {...register("urn", { required: true })} />
```

**Alternatives considered**:
- ❌ Formik: Slower, more re-renders
- ❌ Manual state: Too much code

---

### 5. Zod
**What it is**: TypeScript-first schema validation

**Why we chose it**:
- ✅ Type-safe validation
- ✅ Works with React Hook Form
- ✅ Clear error messages
- ✅ Reusable schemas

**Example**:
```typescript
const registerSchema = z.object({
  urn: z.string().min(1, "URN required"),
  password: z.string().min(6, "Min 6 characters"),
  email: z.string().email("Invalid email")
})
```

**Alternatives considered**:
- ❌ Yup: Less TypeScript support
- ❌ Joi: Backend-focused

---

## Backend Technologies

### 6. Next.js API Routes
**What it is**: Backend API built into Next.js

**Why we chose it**:
- ✅ No separate backend server needed
- ✅ Same codebase as frontend
- ✅ TypeScript support
- ✅ Easy deployment

**Example**:
```typescript
// app/api/register/route.ts
export async function POST(req: Request) {
  const body = await req.json()
  // Handle registration
  return Response.json({ success: true })
}
```

**Alternatives considered**:
- ❌ Express.js: Separate server, more setup
- ❌ NestJS: Too complex for this project

---

### 7. NextAuth.js v5
**What it is**: Authentication library for Next.js

**Why we chose it**:
- ✅ Built for Next.js
- ✅ Supports credentials (URN/password)
- ✅ Session management
- ✅ Role-based access
- ✅ Secure by default

**Features used**:
- Credentials provider (URN + password)
- JWT sessions
- Role-based callbacks
- Protected routes

**Alternatives considered**:
- ❌ Passport.js: More complex setup
- ❌ Auth0: External service, costs money
- ❌ Custom JWT: Security risks, more work

---

### 8. bcryptjs
**What it is**: Password hashing library

**Why we chose it**:
- ✅ Industry standard
- ✅ Secure password hashing
- ✅ Salt generation
- ✅ Works in Node.js

**Usage**:
```typescript
// Hash password
const hashed = await bcrypt.hash(password, 10)

// Verify password
const valid = await bcrypt.compare(password, hashed)
```

**Alternatives considered**:
- ❌ Plain text: NEVER do this!
- ❌ MD5/SHA: Not secure for passwords
- ❌ Argon2: Overkill for this project

---

## Database Technologies

### 9. PostgreSQL
**What it is**: Relational database (SQL)

**Why we chose it**:
- ✅ **Structured data** (students, mentors, applications)
- ✅ **Relationships** (student → mentor → applications)
- ✅ **Data integrity** (foreign keys, constraints)
- ✅ **ACID compliance** (reliable transactions)
- ✅ **Fast searches** (indexed URN lookups)
- ✅ **Industry standard** (used by Google, Apple, Netflix)
- ✅ **Free hosting** (Supabase)

**Why NOT MongoDB**:
- ❌ No enforced relationships
- ❌ Data can be inconsistent
- ❌ Slower for complex queries
- ❌ Not ideal for structured business data

**Example schema**:
```sql
-- PostgreSQL enforces relationships
Student {
  id: primary key
  mentorId: foreign key → Mentor.id (must exist!)
}

-- MongoDB doesn't enforce this
// Student can have invalid mentorId
```

---

### 10. Prisma ORM
**What it is**: Database toolkit for TypeScript

**Why we chose it**:
- ✅ Type-safe database queries
- ✅ Auto-generated types
- ✅ Migration system
- ✅ Great developer experience
- ✅ Visual database browser (Prisma Studio)

**Example**:
```typescript
// Type-safe query
const student = await prisma.student.findUnique({
  where: { urn: "2021001" },
  include: { mentor: true }
})
// TypeScript knows all fields!
```

**Alternatives considered**:
- ❌ Mongoose: For MongoDB only
- ❌ TypeORM: More complex
- ❌ Raw SQL: No type safety

---

## Hosting & Deployment

### 11. Vercel
**What it is**: Hosting platform for Next.js

**Why we chose it**:
- ✅ Made by Next.js creators
- ✅ **Free tier** (perfect for this project)
- ✅ Automatic deployments
- ✅ No backend sleep (unlike Render/Heroku free tier)
- ✅ Global CDN
- ✅ Automatic SSL
- ✅ Easy environment variables

**Free tier includes**:
- Unlimited deployments
- 100GB bandwidth
- Automatic HTTPS
- Custom domains

**Alternatives considered**:
- ❌ Netlify: Less Next.js optimization
- ❌ Heroku: Free tier removed
- ❌ AWS: Too complex for beginners

---

### 12. Supabase
**What it is**: PostgreSQL database hosting

**Why we chose it**:
- ✅ **Free tier** (500MB database)
- ✅ PostgreSQL (not proprietary)
- ✅ Easy setup
- ✅ Built-in auth (optional)
- ✅ File storage included
- ✅ Real-time subscriptions
- ✅ No credit card required

**Free tier includes**:
- 500MB database
- 1GB file storage
- 50,000 monthly active users
- Unlimited API requests

**Alternatives considered**:
- ❌ Railway: Free tier limited
- ❌ PlanetScale: MySQL (we want PostgreSQL)
- ❌ AWS RDS: Complex setup, costs money
- ❌ Local PostgreSQL: Not accessible online

---

## Development Tools

### 13. ESLint
**What it is**: Code linting tool

**Why we use it**:
- ✅ Catches common errors
- ✅ Enforces code style
- ✅ Included with Next.js

---

### 14. tsx
**What it is**: TypeScript execution tool

**Why we use it**:
- ✅ Run TypeScript files directly
- ✅ Used for database seeding
- ✅ Fast and simple

---

## Future Technologies (Phase 2)

### 15. Uploadthing (Planned)
**What it is**: File upload service

**Why we'll use it**:
- ✅ Built for Next.js
- ✅ Free tier available
- ✅ Easy integration
- ✅ Automatic image optimization

**Alternative**: AWS S3 (more complex)

---

### 16. Resend (Planned)
**What it is**: Email sending service

**Why we'll use it**:
- ✅ Modern API
- ✅ Free tier (100 emails/day)
- ✅ React email templates
- ✅ Good deliverability

**Alternative**: Nodemailer (requires SMTP setup)

---

### 17. React-PDF (Planned)
**What it is**: PDF generation library

**Why we'll use it**:
- ✅ Generate PDFs in React
- ✅ Approval letters
- ✅ Reports

**Alternative**: jsPDF (less React-friendly)

---

## Complete Dependency List

### Production Dependencies
```json
{
  "@prisma/client": "^7.8.0",        // Database client
  "@hookform/resolvers": "^5.2.2",   // Form validation
  "bcryptjs": "^3.0.3",              // Password hashing
  "next": "16.2.6",                  // Framework
  "next-auth": "^5.0.0-beta.31",     // Authentication
  "react": "19.2.4",                 // UI library
  "react-dom": "19.2.4",             // React DOM
  "react-hook-form": "^7.76.0",      // Forms
  "zod": "^4.4.3"                    // Validation
}
```

### Development Dependencies
```json
{
  "@types/bcryptjs": "^2.4.6",       // TypeScript types
  "@types/node": "^20",              // Node.js types
  "@types/react": "^19",             // React types
  "@types/react-dom": "^19",         // React DOM types
  "eslint": "^9",                    // Linting
  "eslint-config-next": "16.2.6",    // Next.js ESLint
  "prisma": "^7.8.0",                // Database toolkit
  "tailwindcss": "^4",               // CSS framework
  "tsx": "^4.x",                     // TypeScript runner
  "typescript": "^5"                 // TypeScript
}
```

---

## Why This Stack is Perfect for Your Project

### 1. **Single Language** (TypeScript)
- Frontend: TypeScript
- Backend: TypeScript
- Database: TypeScript (via Prisma)
- No context switching!

### 2. **Single Codebase**
- Everything in one project
- Easier to maintain
- Faster development

### 3. **Type Safety Everywhere**
- Database → TypeScript types (Prisma)
- API → TypeScript types
- Frontend → TypeScript types
- Fewer bugs!

### 4. **Free Hosting**
- Vercel: Free
- Supabase: Free
- Total cost: $0/month

### 5. **Modern & Popular**
- Next.js: 120k+ GitHub stars
- Prisma: 38k+ GitHub stars
- Tailwind: 80k+ GitHub stars
- Great community support

### 6. **Scalable**
- Can handle thousands of users
- Easy to upgrade when needed
- Professional-grade stack

### 7. **Great Developer Experience**
- Hot reload (instant updates)
- TypeScript autocomplete
- Prisma Studio (database GUI)
- Clear error messages

---

## Comparison with MERN Stack

| Feature | Our Stack (Next.js) | MERN Stack |
|---------|-------------------|------------|
| **Projects** | 1 | 2 (frontend + backend) |
| **Language** | TypeScript | JavaScript |
| **Database** | PostgreSQL (SQL) | MongoDB (NoSQL) |
| **Type Safety** | ✅ Everywhere | ❌ Limited |
| **Setup Time** | 10 minutes | 30+ minutes |
| **Deployment** | 1 service | 2 services |
| **Cost** | Free | Free (with limitations) |
| **Learning Curve** | Medium | Medium |
| **Data Integrity** | ✅ Strong | ⚠️ Weak |
| **Relationships** | ✅ Built-in | ❌ Manual |
| **Industry Use** | ✅ Growing fast | ✅ Very popular |

---

## Learning Resources

### Next.js
- Official Docs: https://nextjs.org/docs
- Tutorial: https://nextjs.org/learn

### TypeScript
- Official Docs: https://www.typescriptlang.org/docs
- Handbook: https://www.typescriptlang.org/docs/handbook

### Prisma
- Official Docs: https://www.prisma.io/docs
- Tutorial: https://www.prisma.io/docs/getting-started

### Tailwind CSS
- Official Docs: https://tailwindcss.com/docs
- Playground: https://play.tailwindcss.com

### NextAuth.js
- Official Docs: https://next-auth.js.org
- Examples: https://next-auth.js.org/getting-started/example

---

## Conclusion

This tech stack is:
- ✅ **Modern** - Latest technologies
- ✅ **Reliable** - Battle-tested by big companies
- ✅ **Free** - No hosting costs
- ✅ **Fast** - Great performance
- ✅ **Type-safe** - Fewer bugs
- ✅ **Scalable** - Can grow with your needs
- ✅ **Maintainable** - Easy to update
- ✅ **Popular** - Great community support

**Perfect for your mentor-student portal!** 🚀
