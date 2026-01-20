# Blog App

A full-stack blog application built with React, TypeScript, and TanStack Query. Features a responsive two-panel layout with real-time data fetching and optimistic UI updates.

## Tech Stack

- **Frontend**: React 19, TypeScript
- **State Management**: TanStack Query v5
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Build Tool**: Vite
- **Backend**: JSON Server (for development)

## Setup Instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start JSON Server** (in a separate terminal)
   ```bash
   npx json-server --watch db.json --port 3001
   ```
   Create a `db.json` file if needed:
   ```json
   {
     "blogs": []
   }
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Features Implemented

- **Blog List**: View all blogs in a responsive grid layout
- **Blog Detail**: Full blog view with author info
- **Create Blog**: Form to create new blogs with validation
- **Skeleton Loaders**: Loading states that prevent layout shift
- **Error Handling**: User-friendly error messages with retry options
- **Responsive Design**: Two-panel layout on desktop, single column on mobile
- **Optimistic UI**: Automatic cache invalidation after mutations

## Folder Structure

```
src/
├── api/
│   └── blogs.ts          # API layer (fetch functions, types)
├── hooks/
│   └── useBlogs.ts       # React Query hooks (useBlogs, useBlog, useCreateBlog)
├── components/
│   ├── ui/               # shadcn/ui base components
│   ├── BlogCard.tsx      # Blog preview card
│   ├── BlogList.tsx      # Blog list with loading/error states
│   ├── BlogDetail.tsx    # Full blog view
│   └── CreateBlogForm.tsx # Blog creation form
├── pages/
│   └── Home.tsx          # Main layout with state management
├── lib/
│   ├── queryClient.ts    # TanStack Query configuration
│   └── utils.ts          # Utility functions (cn)
├── App.tsx               # Root component
└── main.tsx              # Application entry point
```

## Key Design Decisions

### API Layer Separation
The API layer (`src/api/blogs.ts`) is completely isolated from React. This makes it:
- Easy to test independently
- Reusable outside of React components
- Simple to swap the fetch implementation later

### React Query Usage
- **Query Keys Factory**: Centralized in `blogKeys` for cache management
- **Enabled Queries**: `useBlog` is disabled until `id` is truthy
- **Cache Invalidation**: Blog list refetches automatically after creating a new blog
- **Default Options**: 5min stale time, no refetch on window focus

### Component-Driven UI
- **shadcn/ui**: Pre-built, accessible components customized with Tailwind
- **Presentational Components**: BlogCard, BlogList, BlogDetail are stateless
- **Container Component**: Home manages all state (selectedBlogId)

### Responsive Layout
- **Two-Panel Design**: Left panel for form + list, right panel for details
- **Sticky Detail View**: Right panel stays sticky while scrolling
- **Mobile First**: Single column on mobile, expands to two columns on `lg` screens

### TypeScript Safety
- All API responses are typed (`Blog`, `CreateBlogInput`)
- Component props are strictly typed
- No `any` types used throughout the codebase
