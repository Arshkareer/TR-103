# Mentor-Student Portal

A comprehensive web application for managing mentor-student relationships and professional development applications.

## Features

✅ **Role-Based Authentication**
- Students can register and login with URN
- Mentors and Dean login only (no registration)
- Secure password hashing with bcrypt

✅ **Smart Application Routing**
- Applications automatically routed to assigned mentor
- Mentors see only their students' applications
- Dean sees all forwarded applications

✅ **Automatic Marks Calculation**
- Based on certificate categories (Academic, Sports, Cultural, etc.)
- Maximum 100 marks cap
- Mentor can adjust marks with justification

✅ **Real-Time Application Tracking**
- Students track application status
- Timeline view with progress percentage
- Email notifications (coming soon)

✅ **Search by URN**
- Mentors search their students
- Dean searches all students

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **Password Hashing**: bcryptjs

## Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- PostgreSQL database (local or cloud)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Database

**Option A: Local PostgreSQL**

Install PostgreSQL on your machine, then update `.env`:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/mentor_portal?schema=public"
```

**Option B: Supabase (Free Cloud Database)**

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string
5. Update `.env`:

```env
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@[YOUR-PROJECT].supabase.co:5432/postgres"
```

### 3. Generate Prisma Client

```bash
npm run db:generate
```

### 4. Push Database Schema

```bash
npm run db:push
```

### 5. Seed Database (Create Sample Mentors & Accounts)

```bash
npm run db:seed
```

This will create:
- 4 Sample Mentors
- 1 Dean account
- 1 Admin account

### 6. Update Environment Variables

Edit `.env` file:

```env
DATABASE_URL="your_database_url_here"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-this"
```

Generate a secure secret:
```bash
openssl rand -base64 32
```

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Default Login Credentials

After seeding, you can login with:

### Mentors
- **URN**: `MENTOR001` | **Password**: `mentor123`
- **URN**: `MENTOR002` | **Password**: `mentor123`
- **URN**: `MENTOR003` | **Password**: `mentor123`
- **URN**: `MENTOR004` | **Password**: `mentor123`

### Dean (Student Welfare)
- **URN**: `DEAN001` | **Password**: `dean123`

### Admin
- **URN**: `ADMIN001` | **Password**: `admin123`

### Students
Students need to register first at `/register`

## Project Structure

```
mentor-portal/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # NextAuth endpoints
│   │   ├── register/     # Student registration
│   │   └── mentors/      # Get mentors list
│   ├── student/          # Student dashboard
│   ├── mentor/           # Mentor dashboard
│   ├── dean/             # Dean dashboard
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   └── page.tsx          # Home page
├── lib/
│   ├── prisma.ts         # Prisma client
│   ├── auth.ts           # NextAuth configuration
│   └── marks-config.ts   # Certificate marks configuration
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
└── types/
    └── next-auth.d.ts    # TypeScript types
```

## Database Schema

### Users
- Authentication for all roles
- URN-based login

### Students
- Personal details (URN, CRN, Branch, Section)
- Assigned mentor relationship

### Mentors
- Employee ID
- Department
- Assigned students

### Applications
- Status tracking
- Marks calculation
- Comments from mentor and dean

### Certificates
- Category and activity type
- File upload
- Marks awarded

## Certificate Categories & Marks

| Category | Activity | Marks |
|----------|----------|-------|
| Academic | Research Paper | 50 |
| Academic | Conference | 30 |
| Academic | Workshop | 10 |
| Sports | International | 50 |
| Sports | National | 40 |
| Sports | State | 30 |
| Technical | Hackathon Winner | 40 |
| Technical | Internship | 30 |
| Leadership | Club President | 30 |
| Social Service | NGO Work | 40 |

**Maximum Total**: 100 marks

## Application Workflow

```
Student → Submit Application
    ↓
Mentor → Review & Forward
    ↓
Dean → Final Approval
    ↓
Student → View Result
```

## Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed database
npm run db:seed

# Lint code
npm run lint
```

## Troubleshooting

### Database Connection Error
- Check if PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Ensure database exists

### Prisma Client Error
- Run `npm run db:generate`
- Restart development server

### Login Not Working
- Check if database is seeded
- Verify credentials
- Check browser console for errors

## Next Steps

1. ✅ Basic authentication - DONE
2. ✅ Student registration - DONE
3. ✅ Database schema - DONE
4. 🔄 Application submission form - IN PROGRESS
5. 🔄 File upload functionality
6. 🔄 Mentor dashboard
7. 🔄 Dean dashboard
8. 🔄 Email notifications
9. 🔄 PDF generation

## Support

For issues or questions, please check:
- Database connection is working
- All environment variables are set
- Dependencies are installed

## License

MIT
