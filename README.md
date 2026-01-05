# Employability Test TypeScript

## Technical Assessment Project with Next.js and TypeScript

---

## Project Summary

This document details the analysis, refactoring, and improvements made to the Employability-Test-Ts project, a Next.js application with TypeScript that consumes the Rick and Morty API. The original project presented multiple architecture, typing, and best practices issues that were systematically identified and corrected.

### Main Changes Implemented

- Updated Next.js from version 15.0.0 to 16.1.1
- Installed and configured Tailwind CSS and styled-components
- Complete restructuring of folders and files
- Implementation of strong typing with TypeScript
- Correction of logic and syntax errors
- Improved state and error handling

---

## Identified Problems

### General Configuration

| Problem              | Description                                   |
| -------------------- | --------------------------------------------- |
| Outdated version     | Next.js 15.0.0 with known vulnerabilities     |
| Inoperative command  | npm run dev did not work correctly            |
| Incorrect structure  | Home) folder without correct parentheses      |
| Missing dependencies | Tailwind CSS not installed in devDependencies |

### Problems by Section

#### App - Main Pages

**Home (page.tsx)**

- Use of any in useState eliminating TypeScript benefits
- Direct fetch in useEffect instead of using services
- Incorrect Card component import
- Use of img instead of next/image
- key={index} as identifier (bad practice)
- Incorrect data (char.description does not exist in the API)

**Layout (page.tsx)**

- html tag incorrectly placed inside the return
- Lack of typing in props
- Metadata not imported correctly

**Dashboard (page.tsx)**

- Incorrect use of any in useState
- Two useEffects disordered and poorly implemented
- Incorrect HTML hierarchy (H6 where H1/H2 should be)
- Non-existent CSS class: className="form-control"
- Mixed languages (English and Spanish)
- Incorrect use of span tag
- DashboardPage component exported but never imported
- Unnecessary divs in the structure

**Login (page.tsx)**

- Use of null where undefined should be used
- handleSubmit without functional redirection
- Incorrectly duplicated || operator
- console.log in production code
- Incorrect error handling
- e.target.name instead of e.target.value in handleChange
- No navigation to register or dashboard

**Register (page.tsx)**

- Same errors as Login
- No redirection to login
- Information not sent to any endpoint

#### App - Components

**Avatar**

- Poorly implemented arrow function
- Illogical use of uppercase
- Style inconsistency (Tailwind vs inline)
- No use of next/image
- Incorrect width and height in styles

**Card**

- Incorrect import of styled-components
- Optional onClick with logic error
- Code errors before return
- Missing "use client" directive (written as "use cleint")

**Sidebar**

- key={index} instead of unique ID
- No real navigation (missing links)
- Styles with height: 100vh (better practice: min-height)

# Future Improvement Proposals

## High Priority

1. Reusable UI Components

Create LoadingState, ErrorState, and EmptyState components for professional and consistent visual feedback.

Medium Priority 2. Custom Hook for Fetching

Create useCharacters hook with centralized fetching logic returning characters, loading, error, and refetch for reusability across multiple pages.

3. Pagination

Implement page state and pass it to getCharacters for better performance with large datasets.

4. Skeleton Loading

Implement CharacterCardSkeleton for better speed perception during loading.

Low Priority 5. Cache with React Query

Implement useQuery from tanstack/react-query for automatic cache and intelligent refetch.

6. Filters and Search

Add searchTerm and selectedStatus parameters to getCharacters for better user experience.

Change Verification
Successful build: npm run build executed without errors
Maintained functionality: All original features work
Compatibility: No breaking changes in existing API
Documentation: Inline comments added for maintainability
Tools Used
TypeScript - Static typing
Next.js 16.1.1 - React Framework
Tailwind CSS - CSS utilities
styled-components - CSS-in-JS (in Card.tsx)
ESLint - Code linting
