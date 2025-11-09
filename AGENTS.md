# Agent Guidelines

## Build/Test/Lint Commands
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- No test framework configured (no test scripts in package.json)

## Architecture & Structure
- **Framework**: Astro 5.10.1 with TypeScript (strict config)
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
