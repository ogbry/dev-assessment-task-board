# Task Board System

A task management system with multiple boards and tasks, built with Next.js 14, TypeScript, Prisma, and Tailwind CSS.

## Requirements

- Node.js 18 or higher
- npm (comes with Node.js)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npx prisma migrate dev
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: SQLite (via Prisma ORM)
- **Styling**: Tailwind CSS
- **ORM**: Prisma

## Features

### Dashboard (/)
- View all boards as cards
- Create new boards with name, description, and color
- Delete boards (with confirmation)
- Navigate to board detail pages

### Board Detail (/board/[id])
- View board information
- Create new tasks with title, description, and priority
- View tasks organized by status (To Do, In Progress, Done)
- Change task status via dropdown
- Edit task titles inline (click to edit)
- Delete tasks (with confirmation)
- Filter tasks by status
- Sort tasks by created date, priority, or title

## API Endpoints

### Boards
- `GET /api/boards` - Get all boards with task counts
- `POST /api/boards` - Create a new board
- `GET /api/boards/[id]` - Get a board with all its tasks
- `PATCH /api/boards/[id]` - Update a board
- `DELETE /api/boards/[id]` - Delete a board and all its tasks

### Tasks
- `GET /api/tasks` - Get all tasks (optional: ?boardId=xxx)
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/[id]` - Get a single task
- `PATCH /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

## Database Schema

### Board
- `id` - Primary key (CUID)
- `name` - Board name (required)
- `description` - Optional description
- `color` - Optional color for visual identification
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

### Task
- `id` - Primary key (CUID)
- `boardId` - Foreign key to Board (cascade delete)
- `title` - Task title (required)
- `description` - Optional description
- `status` - "todo" | "in_progress" | "done"
- `priority` - "low" | "medium" | "high"
- `dueDate` - Optional due date
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── boards/
│   │   │   ├── route.ts          # GET all, POST
│   │   │   └── [id]/route.ts     # GET one, PATCH, DELETE
│   │   └── tasks/
│   │       ├── route.ts          # GET all, POST
│   │       └── [id]/route.ts     # GET one, PATCH, DELETE
│   ├── board/
│   │   └── [id]/page.tsx         # Board detail page
│   ├── layout.tsx
│   ├── page.tsx                  # Dashboard
│   └── globals.css
├── components/
│   ├── BoardCard.tsx
│   ├── CreateBoardModal.tsx
│   ├── CreateTaskForm.tsx
│   ├── TaskCard.tsx
│   └── TaskColumn.tsx
├── lib/
│   └── prisma.ts                 # Prisma client singleton
└── types/
    └── index.ts                  # TypeScript types
```
