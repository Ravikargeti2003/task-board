<!-- This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details. -->


# TaskBoard - Full Stack Developer Assignment

A full-stack task management application built with Next.js, TypeScript, MySQL, Prisma ORM, and Tailwind CSS.

## Live URL
Local setup only (deployment optional as per assignment)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: MySQL
- **ORM**: Prisma ORM
- **Authentication**: NextAuth.js v5
- **Styling**: Tailwind CSS
- **Password Hashing**: bcryptjs

## Authentication Flow

1. **Signup**: User submits name, email, and password → password is hashed using bcrypt (12 salt rounds) → user record saved to MySQL database
2. **Login**: User submits credentials → NextAuth CredentialsProvider looks up user by email → bcrypt compares submitted password with stored hash → if valid, a JWT token is issued and stored in a session cookie
3. **Protected Routes**: Every protected page calls `auth()` (server-side) → if no valid session exists, user is redirected to `/login`
4. **Sign Out**: Session cookie is cleared and user is redirected to `/login`

## Database Schema
```
User
├── id          String    (cuid, primary key)
├── name        String
├── email       String    (unique)
├── password    String    (bcrypt hashed, never stored as plaintext)
├── createdAt   DateTime
├── updatedAt   DateTime
└── tasks       Task[]    (one-to-many relationship)

Task
├── id          String    (cuid, primary key)
├── title       String
├── status      Enum      (TODO | IN_PROGRESS | DONE)
├── userId      String    (foreign key → User.id, cascades on delete)
├── createdAt   DateTime
└── updatedAt   DateTime
```

**Relationship**: One User can have many Tasks. Each Task belongs to exactly one User.

## Features

- User signup and login with secure password hashing
- Create tasks with a title and initial status
- View all tasks belonging to the logged-in user
- Update task status inline (Todo / In Progress / Done)
- Tasks grouped by status on the dashboard
- Progress bar showing completion percentage
- Responsive layout for all screen sizes
- Loading and empty states handled

## Project Structure
```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx        # Login page
│   │   └── signup/page.tsx       # Signup page
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/    # NextAuth handler
│   │   │   └── signup/           # Custom signup endpoint
│   │   └── tasks/
│   │       ├── route.ts          # GET all tasks, POST create task
│   │       └── [id]/route.ts     # PATCH update task status
│   ├── dashboard/page.tsx        # Main dashboard (protected)
│   ├── layout.tsx
│   └── page.tsx                  # Root redirect
├── components/
│   ├── DashboardClient.tsx       # Dashboard UI with state
│   ├── Navbar.tsx
│   ├── Providers.tsx             # NextAuth session provider
│   ├── TaskCard.tsx              # Individual task card
│   └── TaskForm.tsx              # New task form
├── lib/
│   ├── auth.ts                   # NextAuth configuration
│   └── prisma.ts                 # Prisma client singleton
└── types/
    └── index.ts                  # TypeScript types
```

## Steps to Run Locally

### Prerequisites
- Node.js 18+
- MySQL running locally
- MySQL Workbench (or any MySQL client)

### Setup

**1. Clone the repository**
```bash
git clone <your-repo-url>
cd task-board
```

**2. Install dependencies**
```bash
npm install
```

**3. Create the MySQL database**

Open MySQL Workbench and run:
```sql
CREATE DATABASE taskboard;
```

**4. Set up environment variables**

Create a `.env` file in the root directory:
```env
DATABASE_URL="mysql://root:yourpassword@localhost:3306/taskboard"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

Replace `yourpassword` with your MySQL root password.

**5. Generate Prisma client and push schema**
```bash
npx prisma generate
npx prisma db push
```

**6. Start the development server**
```bash
npm run dev
```

**7. Open the app**

Visit [http://localhost:3000](http://localhost:3000)

You will be redirected to the login page. Create a new account via Sign Up, then log in to access the dashboard.

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/signin` | Login (NextAuth) | No |
| GET | `/api/tasks` | Get all tasks for logged-in user | Yes |
| POST | `/api/tasks` | Create a new task | Yes |
| PATCH | `/api/tasks/:id` | Update task status | Yes |