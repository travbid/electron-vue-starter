# Electron Vue Starter

A template project combining Electron, Vue 3, TypeScript, Webpack 5, and C++ Node native addons.

## Prerequisites

- Node.js >= 22.12.0
- C++20 compiler toolchain (for building the native addon in `src/main/native`)

## Project setup

```bash
npm install
```

## Scripts

### Development (hot-reloading renderer + Electron)

```bash
npm run dev
```

### Production build

```bash
npm run build
```

Run the production build locally:

```bash
./node_modules/.bin/electron ./dist/app/main.js
```

### Package distributables (`release/`)

```bash
npm run pkg
```

### Unit tests (Jest)

```bash
npm run test:unit
```

### End-to-end tests (Playwright + Electron)

Build first, then run Playwright against the built Electron app:

```bash
npm run build
npm run test:e2e
```

### Lint and typecheck

```bash
npm run lint
npm run typecheck
```

### Generate C++ `compile_commands.json` (for `clangd`)

```bash
npm run compile-commands
```

## Configuration

- Webpack: `configs/webpack.common.mts`, `configs/webpack.main.mts`, `configs/webpack.renderer.mts`
- Packaging: `"build"` field in `package.json` (`electron-builder`)
- TypeScript: `tsconfig.json`
- Linting: `eslint.config.ts`
- Tests: `jest.config.ts`, `playwright.config.ts`
