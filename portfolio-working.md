# Portfolio Working: Pipeline & Build Documentation

This document describes the compilation details, development/build pipelines, and technical configurations for the portfolio website.

---

## 1. Technical Stack Overview

- **Core Framework:** Next.js 15.5.20 (App Router, React 19.0.0, React DOM 19.0.0)
- **Styling:** Tailwind CSS v4.0.0 (using `@tailwindcss/postcss`)
- **Animations:** Motion v12.0.0 (formerly Framer Motion, imported from `motion/react`)
- **3D Graphics:** Three.js, React Three Fiber (R3F), and Drei (used for background interactive graphics)
- **Type Checking:** TypeScript 5.x (Strict mode)

---

## 2. Compilation Fix: Reveal Component (`Reveal.tsx`)

### The Issue
During the production build (`npm run build`), the TypeScript compiler threw the following compilation error:
```text
./src/components/ui/Reveal.tsx:44:6
Type error: This JSX tag's 'children' prop expects type 'never' which requires multiple children, but only a single child was provided.
  42 |
  43 |   return (
> 44 |     <Tag ref={ref} className={cn(className)}>
     |      ^
  45 |       {children}
  46 |     </Tag>
  47 |   );
```

### Root Cause
In [Reveal.tsx](file:///C:/dev/anchit-portfolio/src/components/ui/Reveal.tsx), the `Reveal` component accepts an optional prop `as` (defaulting to `"div"`) representing the HTML element/component tag to render:
```typescript
interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: React.ElementType; // <-- ElementType union
}
```
When `as: Tag` is passed down, the TypeScript compiler attempts to resolve the JSX types for `Tag`. In React 19 / TypeScript 5+, when a JSX tag is generic or typed broadly as `React.ElementType`, TypeScript's JSX resolution cannot guarantee the exact signature of the tag's `children` prop and defaults to expecting `never` or specific structures, resulting in a type checker failure when passing a single React node child.

### The Fix
To bypass the strict JSX children typing of dynamic tags without affecting runtime behavior, we cast `Tag` to `any` internally:
```typescript
  const TagComponent = Tag as any;

  return (
    <TagComponent ref={ref} className={cn(className)}>
      {children}
    </TagComponent>
  );
```
By binding the dynamic `Tag` to `TagComponent` typed as `any`, TypeScript bypasses the JSX properties constraint check, successfully compiling the component with both `ref` and `children`.

---

## 3. Portfolio Development & Build Pipeline

The portfolio uses standard Next.js npm scripts defined in `package.json`:

| Command | Command Line | Description |
|---|---|---|
| **Development** | `npm run dev` | Spins up the Next.js dev server with Turbopack at `http://localhost:3000`. |
| **Build** | `npm run build` | Compiles the production-ready build, runs type checking, and optimizes pages. |
| **Start** | `npm run start` | Serves the production build locally. |
| **Lint** | `npm run lint` | Runs ESLint rules over the codebase. |

### Build Pipeline Stages:
1. **Compilation:** Compiles TSX files to JavaScript using SWC (optimized for Next.js).
2. **Type Checking:** Runs strict type checks (`tsc --noEmit`).
3. **Static Generation:** Prerenders pages (e.g. `/`, `/robots.txt`, `/sitemap.xml`) to HTML and outputs performance metrics.

---

## 4. Verification

A production build was executed successfully:
- **Build Status:** `Compiled successfully`
- **Output Bundle Sizes:**
  - Route `/` (Home): `48.4 kB` (First Load JS: `151 kB`)
  - Route `/_not-found` (404 Page): `993 B` (First Load JS: `104 kB`)
