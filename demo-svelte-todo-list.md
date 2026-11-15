# 📝 Svelte 5 Todo List Demo — Learning Project Plan

**Purpose**: A simple, well-documented learning project showcasing Svelte 5 basics with CRUD operations and API integration.

---

## Overview

A todo list application built with **Svelte 5** using the latest runes syntax (`$state`, `$derived`, `onMount`). The app demonstrates core reactivity concepts while fetching data from a mock API served by SvelteKit's file-based routes.

---

## Learning Goals

This project will demonstrate:

- ⚡ **Svelte 5 Runes**: Understanding reactive state with `$state`
- 📥 **Async Data Fetching**: Handling API calls and loading states
- 🛠️ **Form Handling**: User input validation and submission patterns
- 💾 **Local Storage Persistence**: Keeping todos between page refreshes
- 🧱 **Component Structure**: Organizing code into modular, reusable components
- 🎨 **CSS Scoping**: Using Svelte's native scope mode for encapsulated styles
- ✂️ **Conditional Rendering**: Showing/hiding elements based on app state

---

## Tech Stack

| Technology | Purpose | Notes |
|------------|---------|-------|
| ⬢ **Svelte 5** | Core framework | Latest version with runes syntax |
| 🏗️ **SvelteKit** | Routing, file-based structure, and mock API server | No Express dependency needed |
| 🔧 **Vite** | Build tool and dev server | Fast HMR for development |
| 🎨 **Plain CSS** | Styling | No Tailwind or other UI framework |
| 💾 **Local Storage** | Persistence | Browser-based, no backend needed |

---

## 📋 Step-by-Step Implementation Plan

### ✅ Task 1.1: Mock API Setup (~15 min) - **DONE** ✓

**File**: `src/routes/api/todos/+server.ts`

**What to build**:
- SvelteKit server file serving JSON data
- GET endpoint at `/api/todos` with optional `?completed=true` query param
- Simulated 500ms network delay for realistic loading states
- Filter todos by completed status when query param provided

```typescript
import { json } from '@sveltejs/kit';
import todos from '../../../static/todos.json';

export async function GET({ url }) {
  const filterCompleted = url.searchParams.get('completed') === 'true';
  
  let result = todos;
  if (filterCompleted) {
    result = todos.filter(todo => todo.completed);
  }

  // Simulate network delay for realistic loading states
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return json(result);
}
```

**Test**: Use `curl http://localhost:5174/api/todos` in browser or terminal after starting dev server.

---

#### ✅ Task 1.2: Seed Data (~5 min) - **DONE** ✓

**File**: `static/todos.json`

**What to build**:
- Array of 3 sample todo objects
- Each object has: `id`, `title`, `completed`
- Mix of completed and incomplete items for demo

```json
[
  { "id": 1, "title": "Learn Svelte 5 runes", "completed": false },
  { "id": 2, "title": "Master component composition", "completed": true },
  { "id": 3, "title": "Build a portfolio site", "completed": false }
]
```

---

#### ✅ Task 1.3: Global Styles (~10 min) - **DONE** ✓

**Files**: `src/app.css`, `svelte.config.js`, `vite.config.ts`

**What's built**:
- Minimal CSS reset (box-sizing, margins)
- Body typography and spacing defaults
- Container max-width and centering
- Utility classes for layout (.flex, .center)
- SvelteKit configuration files

```css
* { box-sizing: border-box; }
body { font-family: system-ui; margin: 0; }
.container { max-width: 600px; margin: 0 auto; padding: 2rem; }
```

---

### ✅ Task 2.1: TodoItem Component (~20 min) - **DONE** ✓

**File**: `src/lib/components/TodoItem.svelte`

**What's built**:
- Accept props: `todo`, `onToggle`, `onDelete`
- Render checkbox (circle with checkmark if completed)
- Title text with strikethrough when done
- Delete button (× icon)
- CSS scoped styling for each part

---

#### ✅ Task 2.2: AddTodoForm (~25 min) - **DONE** ✓

**File**: `src/lib/components/AddTodoForm.svelte`

**What's built**:
- Input field for todo text with label
- Submit button ("➕ Add Todo")
- Real-time validation (don't submit empty strings)
- Error state for invalid input
- Clear feedback states

---

#### ✅ Task 2.3: TodoList Component (~20 min) - **DONE** ✓

**File**: `src/lib/components/TodoList.svelte`

**What's built**:
- Accept `todos` array and optional `filter` prop
- Pass `onToggle` and `onDelete` handlers down to `TodoItem`
- Render list with proper spacing
- Show empty state when no todos match filter
- Stats display (pending/completed counts)

---

#### ✅ Task 3.1: TodoFilter Component (~15 min) - **DONE** ✓

**File**: `src/lib/components/TodoFilter.svelte`

**What's built**:
- Tab/buttons for filter selection (All | Active | Done)
- Bind value to parent via `$props<{model, options}>`
- Active tab indicator (highlight selected)

---

#### ✅ Task 3.2: Main App Component (~25 min) - **DONE** ✓

**File**: `src/routes/+page.svelte`

**What's built**:
- Import and wire all components together
- `$state` for todos, loading state, error, filter
- `onMount` for API fetching on component mount
- Show loading text while fetching
- Display error message if fetch fails
- Delegates events from forms to handlers

---

#### ⏳ Task 4.1: Local Storage Sync (~20 min) - **TODO**

**File**: `src/routes/+page.svelte`

**What to build**:
- On mount: read from localStorage, override API data if exists
- Before every state change: write to localStorage
- Format for JSON serialization (handle empty arrays)
- Error handling for storage failures

---

#### ⏳ Task 4.2: Icons & Visual Polish (~10 min) - **TODO**

**What to add**:
- Use emoji or Unicode characters for icons (keep zero dependencies):
  - ✓ for completed checkmark
  - ✕ / × for delete button
  - ⚡ / 🔄 for loading indicator
  - ➕ / + for add button
- Smooth transitions on state changes
- Hover states for interactive elements
- Consistent spacing and typography

---

#### ⏳ Task 4.3: Documentation & README (~10 min) - **TODO**

**File**: `README.md` in project root

**What to include**:
- How to run the app (`npm dev`)
- What each component does
- Svelte 5 runes used and explained
- Mock API architecture note

---

## 🛠️ Development Flow Recommendation

```
1. Start mock API server (Task 1.1) → `npm run dev` and test at http://localhost:5173/api/todos with curl or browser
2. Create seed data (Task 1.2) → Verify JSON format
3. Write global styles (Task 1.3) → Preview in browser
4. Build TodoItem component (Task 2.1) → Isolated test
5. Build AddTodoForm (Task 2.2) → Test validation flow
6. Build TodoList component (Task 2.3) → Wire with Item component
7. Create main page (Task 3.2) → Integrate all components
8. Build TodoFilter (Task 3.1) → Connect to App state
9. Add localStorage (Task 4.1) → Test persistence
10. Polish UI (Task 4.2) → Final visual pass
11. Write docs (Task 4.3) → README and inline comments
```

---

## 🎯 Quality Checklist

- [ ] All Svelte 5 runes properly used (`$state`, `$derived`, `onMount`)
- [ ] Loading state shown during API fetch
- [ ] Error handling with user feedback
- [ ] Todos persist after page refresh (via local storage)
- [ ] Component props typed (if using TS)
- [ ] Clean separation of concerns (data vs presentation)
- [ ] CSS scoped to prevent leaks
- [ ] Well-commented code for learners
- [ ] Mock API simulated with reasonable delay (300-500ms)
- [ ] Delete/confirm patterns handled safely

---

## Expected Outcome

A clean, minimal todo application that:
- Runs entirely locally with no external dependencies
- Demonstrates Svelte 5 syntax patterns clearly
- Shows both data and UI components working together
- Uses mock API to teach async patterns without real network complexity
- Is easy to extend and modify for learning

---

## Summary

This demo is intentionally simple but covers the core patterns a beginner needs: state management, forms, async fetching, component structure, and event handling. The mock API removes external dependencies while still teaching important async/await patterns that apply to real APIs.
