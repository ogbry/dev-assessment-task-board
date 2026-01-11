# Architecture Decisions

## Technology Choices

### Why Next.js 14 with App Router?

I chose the **App Router** over Pages Router for several reasons:

1. **Modern React Patterns**: App Router uses React Server Components by default, enabling better performance through server-side rendering
2. **Simplified Data Fetching**: Built-in support for async/await in components
3. **Better File-Based Routing**: More intuitive colocation of related files (page, layout, loading, error)
4. **Future-Proof**: App Router is the recommended approach for new Next.js projects

### Why SQLite with Prisma?

1. **SQLite**:
   - Zero configuration required - no separate database server needed
   - Perfect for development and assessment purposes
   - File-based, making it easy to share and version control
   - Can be easily swapped for PostgreSQL in production

2. **Prisma ORM**:
   - Type-safe database queries with full TypeScript support
   - Auto-generated types from schema
   - Easy migrations and schema management
   - Excellent developer experience

### Why Tailwind CSS?

1. **Rapid Development**: Utility-first approach allows quick styling without context switching
2. **Consistency**: Built-in design system ensures consistent spacing, colors, and typography
3. **Small Bundle Size**: Only used classes are included in production
4. **No Custom CSS Files**: All styling in component files improves maintainability

## Data Structure Design

### Database Schema Decisions

**Board Table**:
- `id`: CUID for globally unique, URL-safe identifiers
- `name`: Required field - every board needs a name
- `description`: Optional for additional context
- `color`: Optional for visual organization on dashboard
- `createdAt/updatedAt`: Timestamps for sorting and auditing

**Task Table**:
- `id`: CUID for consistency with Board
- `boardId`: Foreign key establishing one-to-many relationship
- `title`: Required - tasks need titles
- `description`: Optional for detailed task information
- `status`: String enum ("todo", "in_progress", "done") - simple and extensible
- `priority`: String enum ("low", "medium", "high") - helps with task organization
- `dueDate`: Optional for deadline tracking
- `createdAt/updatedAt`: Timestamps for sorting and history

### Cascade Delete Decision

When a board is deleted, all its tasks are also deleted (`onDelete: Cascade`). This decision was made because:
- Tasks have no meaning without their parent board
- Prevents orphaned records in the database
- Simpler user experience - deleting a board cleans up everything
- Users are warned with a confirmation dialog

## API Design

### RESTful Endpoints

The API follows REST conventions:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/boards | List all boards |
| POST | /api/boards | Create board |
| GET | /api/boards/[id] | Get board with tasks |
| PATCH | /api/boards/[id] | Update board |
| DELETE | /api/boards/[id] | Delete board |
| GET | /api/tasks | List tasks (filterable) |
| POST | /api/tasks | Create task |
| GET | /api/tasks/[id] | Get single task |
| PATCH | /api/tasks/[id] | Update task |
| DELETE | /api/tasks/[id] | Delete task |

### Error Handling

All endpoints follow consistent error handling:
- `200`: Successful GET/PATCH/DELETE
- `201`: Successful POST (resource created)
- `400`: Bad request (missing/invalid data)
- `404`: Resource not found
- `500`: Server error

## Frontend Architecture

### Component Structure

```
Components are organized by responsibility:
- BoardCard: Display board in dashboard grid
- CreateBoardModal: Form for new boards
- TaskCard: Individual task with edit/delete
- TaskColumn: Container for tasks by status
- CreateTaskForm: Expandable form for new tasks
```

### State Management

Used React's built-in state management:
- `useState` for local component state
- `useCallback` for memoized functions
- Props drilling for simple component trees

This approach was chosen because:
- Application is small enough that global state isn't needed
- Reduces complexity and dependencies
- Easier to understand and maintain

### Data Flow

1. **Dashboard**: Fetches boards on mount, manages board list state
2. **Board Detail**: Fetches board with tasks, manages task state locally
3. **Updates**: Optimistic UI updates - state changes immediately, then syncs with API

### Routing

```
/                   - Dashboard (list all boards)
/board/[id]         - Board detail (manage tasks)
/api/boards/*       - Board API routes
/api/tasks/*        - Task API routes
```

## What Would I Change?

### With More Time

1. **Add Loading States**: Skeleton loaders for better perceived performance
2. **Drag and Drop**: React Beautiful DnD for task reordering
3. **Search**: Full-text search across boards and tasks
4. **Testing**: Unit tests for components, integration tests for API
5. **Error Boundaries**: Better error handling in React components
6. **Caching**: React Query or SWR for intelligent data caching

### For Production

1. **Database**: Switch to PostgreSQL for scalability
2. **Authentication**: Add user accounts and authorization
3. **Validation**: Use Zod for runtime type validation
4. **Rate Limiting**: Protect API from abuse
5. **Logging**: Structured logging for debugging
6. **Monitoring**: Error tracking with Sentry or similar
7. **CI/CD**: Automated testing and deployment pipeline

### Known Limitations

1. **No Real-Time Updates**: Changes don't sync across browser tabs
2. **No Undo**: Deleted items are permanently gone
3. **Basic Validation**: Could be more comprehensive
4. **No Pagination**: All boards/tasks loaded at once
5. **No Dark Mode**: Only light theme implemented
