# Agent Guidelines

## Build/Test/Lint Commands
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- No test framework configured (no test scripts in package.json)

## Architecture & Structure
- **Framework**: Astro 6.1.5 with TypeScript (strict config)
- **Styling**: TailwindCSS 4.1.10 with Vite plugin
- **Package Manager**: pnpm 10.6.4
- **Structure**: Standard Astro project with `src/pages/` and `src/layouts/`
- **Main Entry**: `src/pages/index.astro`
- **Base Layout**: `src/layouts/BaseLayout.astro`

## Code Style & Conventions
- Use TypeScript with strict Astro tsconfig
- Import CSS in layout frontmatter: `import "./style.css"`
- Component imports use relative paths with alias from src directory: `import BaseLayout from "~/layouts/BaseLayout.astro"`
- Astro component structure: frontmatter in `---` blocks, then HTML
- Use two spaces for indentation in Astro files
- Convert indentation to two spaces whenever tabs are encountered
- HTML attributes use double quotes
- Meta tags include viewport and generator
- Use `<slot />` for layout content insertion
- Use TailwindCSS classes inside class attributes, do not apply inline style for components with <style> tag unless it is not supported by tailwind CSS.

## TailwindCSS Styling
- All component styling uses TailwindCSS directly in the class attribute of the tag the style will be applied.
- Global utilities are defined in `src/layouts/style.css` (e.g., `scrollbar-hide`)
- Responsive classes use sm:, md:, lg: breakpoints

# Architecture

## Site Structure:
  - `src/pages/index.astro`  - Home Page/Blog Index
  - `src/pages/[post].astro` - Blog post page (dynamic route)
  - `src/pages/about.astro`  - About page
  - `src/pages/admin.astro`  - Decap CMS page

# Design

## Design system

# Dos and Dont's

- If the current content of the project is different from something you created in a previous step, respect current content, if the latest instruction specifically ask to touch that code ask the user to confirm.
- When I ask to improve presentation/layout NEVER EVER edit content/information.
- Don't assume the code is the same from the last time, before start planning new things do a diff from the actual code and your internal state, update your state accordingly, and only then plan the new code.
