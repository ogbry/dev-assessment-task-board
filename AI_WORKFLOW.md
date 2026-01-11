# AI Workflow

## Tool Used

I used **Claude Code** (Anthropic's CLI tool) for this assessment.

## How I Used AI

Claude Code was used as an AI pair programmer throughout the development process. I provided high-level requirements and the AI helped generate code, suggest implementations, and debug issues.

## Example Prompts

### 1. Project Scaffolding
**Prompt**: "Create a Prisma schema with Board and Task models where Task has a foreign key to Board with cascade delete"

**Result**: The AI generated a complete Prisma schema with:
- Board model with id, name, description, color, timestamps
- Task model with all required fields including status enum values
- Proper relationship with `onDelete: Cascade`

This worked well and required no modifications.

### 2. API Route Generation
**Prompt**: "Create Next.js API routes for boards with proper error handling and validation"

**Result**: The AI generated comprehensive API routes with:
- Proper HTTP methods (GET, POST, PATCH, DELETE)
- Input validation for required fields
- Error handling with appropriate status codes (200, 201, 400, 404, 500)
- Prisma queries with includes for related data

The generated code was production-ready and followed best practices.

### 3. Frontend Components
**Prompt**: "Create a TaskCard component that allows inline editing of the title and status changes"

**Result**: The AI created a component with:
- Click-to-edit functionality for task titles
- Dropdown for status changes
- Delete button with confirmation
- Proper TypeScript types

Minor adjustments were needed for styling consistency.

## My Process

### What I Used AI For:
- Initial project scaffolding (Next.js setup, Prisma configuration)
- Database schema design
- API route implementation with CRUD operations
- React component generation
- TypeScript type definitions
- Error handling patterns

### What I Coded/Adjusted Manually:
- Fine-tuning UI styling and layout
- Adjusting component props and interfaces
- Debugging minor issues with state management
- Customizing the user experience (confirmations, loading states)

### Where AI-Generated Code Needed Fixes:
- Some TypeScript types needed adjustment for newer Next.js 14 conventions (route params as Promise)
- Initial Prisma client import path needed to match the generated output directory
- Minor styling adjustments for better visual consistency

### How I Fixed Problems:
- Used AI to debug TypeScript errors by providing error messages
- Iteratively refined prompts when initial output wasn't quite right
- Combined AI suggestions with my understanding of the requirements

## Time Management

### First 30 minutes:
- Project setup (Next.js, Prisma, dependencies)
- Database schema design and migration
- Prisma client configuration

### Next 30 minutes:
- Board API routes (CRUD operations)
- Task API routes (CRUD operations)
- Testing API endpoints

### Next 45 minutes:
- Dashboard page with board list
- Board detail page with task columns
- Create forms and modals
- Task filtering and sorting

### Last 15 minutes:
- README documentation
- AI workflow documentation
- Architecture documentation
- Code cleanup

### What I Built:
- Complete dashboard with board management
- Board detail page with task kanban-style columns
- Full CRUD for boards and tasks
- Filtering and sorting functionality
- Responsive design with Tailwind CSS

### What I Would Add With More Time:
- Drag and drop for task reordering
- Search functionality
- Due date picker component
- Task assignment feature
- Analytics dashboard (bonus feature)
- Unit and integration tests
