# Nexora Architecture & Documentation

## 1. Project Structure Explanation

The project follows a scalable Next.js App Router structure tailored for a SaaS platform.

### Folder Architecture
- **src/app**: Contains all routes and layouts.
  - **(auth)**: Route group for authentication pages (`/login`, `/signup`). Keeps auth logic separate.
  - **(dashboard)**: Route group for the main application (`/dashboard`, `/resume`, `/interview`, etc.).
    - Uses a `layout.tsx` specific to the dashboard that includes the `Sidebar`.
  - **api**: API routes (if backend is integrated via Next.js).
- **src/components**: UI components.
  - **layout**: Structural components like `Sidebar`, `Navbar`.
  - **ui**: Reusable UI atoms (Buttons, Cards, Inputs).
- **src/lib**: Utilities and core logic.
  - **features**: Redux slices organized by domain (`auth`, `resume`, `interview`, `subscription`).
  - **store.ts**: Central Redux store configuration.
  - **hooks.ts**: Typed hooks for accessing the store.

### Routing Approach
- **Next.js File-system Routing**: URLs map directly to the folder structure.
- **Route Groups `()`**: Used to organize code without affecting the URL structure.
- **Protected Routes**: Logic implemented in middleware (to be added) or client-side checks in Layouts.

### Redux Store Setup
- **Redux Toolkit**: Used for simplified state management.
- **Slices**: State is divided into modular slices (`auth`, `resume`, `interview`, `subscription`).
- **StoreProvider**: A client-component wrapper around `children` in the Root Layout to provide the Redux store to the entire app.

### API Structure
- **RTK Query**: Implemented in `apiSlice.ts`.
- **Centralized Configuration**: All API calls share a base URL and logic (e.g., attaching auth headers).
- **Code Splitting**: API endpoints can be injected from feature slices to keep code modular.

## 2. State Management Strategy

### Why Redux Toolkit?
- **Global State**: Required for features like User Session, Subscription Status, and Resume Data that are accessed across multiple pages.
- **Predictability**: Redux provides a strict unidirectional data flow.
- **DevTools**: Excellent for debugging complex state changes in a resume builder or interview session.

### Global vs Local State
- **Global (Redux)**: User data, Authentication status, API cache, Shared data (e.g., active resume).
- **Local (React State)**: Form inputs, UI toggles (e.g., modal open/close), temporary component state.

### RTK Query & API Caching
- **Automated Caching**: RTK Query caches API responses. If you fetch the same data twice, it serves from cache unless invalidated.
- **Tags**: We use tags (`User`, `Resume`) to automatically invalidate cache and re-fetch data when a mutation (create/update) occurs.

## 3. Deployment Readiness

### Environment Setup
Create a `.env.local` file with:
```bash
NEXT_PUBLIC_API_URL=https://api.nexora.com # or http://localhost:5000
```

### Build Instructions
Run the following commands to build for production:
```bash
npm run build
npm start
```

### Production Considerations
- **SEO**: Meta tags are dynamically configured in `layout.tsx` and pages.
- **Performance**: Route segments are automatically code-split.
- **Security**: 
  - Ensure HTTPS is enabled.
  - Store tokens securely (HttpOnly cookies recommended).
  - Implement Middleware for route protection.

## Design System
- **CSS Variables**: Defined in `globals.css` for easy theming (Dark mode by default).
- **Responsive**: Flexbox and Grid used for layouts.
- **Mobile-First**: Styles are verified for mobile, tablet, and desktop.
