---
name: code-review
description: Use when the user asks to review code, check a PR, audit a file, or find issues in existing code.
---

# Code Review

Check the code against this project's conventions. Report issues by severity: **Critical** (must fix), **Issue** (should fix), **Suggestion** (consider). General correctness, typing and security are assumed; this list covers only what is specific to this stack.

## Server/client boundary
- No unnecessary `"use client"`. Does the component actually use hooks, events, Motion or browser APIs?
- No data fetching in client components. Use Server Components or Server Actions.

## Components
- Shadcn components used where they exist, with no custom rebuilds and no raw HTML equivalents.
- No custom CSS or inline styles. Tailwind utility classes only, with shared values in `globals.css` variables.
- URL state uses nuqs.

## If the project uses Clerk
- No prebuilt Clerk components (`<SignIn />`, `<SignUp />`, `<UserButton />`, `<UserProfile />`).
- `auth()` in server code, `useAuth()` / `useUser()` in client code.
- Protected routes are covered by the proxy/middleware or an explicit auth check.

## If the project uses Supabase
- The secret key (`SUPABASE_SECRET_KEY`, `lib/supabase/admin.ts`) is never reachable from client code.
- RLS is enabled on every table that holds user data, with policies on `auth.jwt()->>'sub'` (the Clerk user ID), not `auth.uid()`.
- Types were regenerated after schema changes.

## If the project is a public site
- Every page exports metadata (title, description, openGraph).
- Images use Next.js `<Image />` with descriptive `alt` text.
