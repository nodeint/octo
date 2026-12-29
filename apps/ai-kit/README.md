# ai-kit

Template app for AI features, built with React Router (SSR) and `@workspace/ds`.
Only the structure is provided; add features as they are needed.

## Layout

```text
apps/ai-kit/
  public/                 # Static assets served as-is
  src/
    root.tsx              # Document shell, theme provider, global styles
    app.css               # App-level styles on top of @workspace/ds
    routes.ts             # Route table
    routes/               # Route modules (one file per route)
    components/           # UI shared across features
    features/             # Feature modules: components, model, hooks
    lib/                  # Shared utilities
  react-router.config.ts  # SSR mode and source directory
  vite.config.ts          # Vite and React Router plugin
  tsconfig.json           # Typechecking
```

## Commands

Run from the repository root:

```bash
pnpm --filter ai-kit dev        # Development server
pnpm --filter ai-kit build      # Production build
pnpm --filter ai-kit start      # Serve the production build
pnpm --filter ai-kit typecheck  # Route types and TypeScript
```

## Rules

- Build UI with `@workspace/ds` components and tokens; do not restyle them locally.
- Keep feature code under `src/features/<feature>/`; import across features only through their public entry.
- Keep provider API keys and other secrets on the server (`.server.ts` files); never expose them to the client bundle.
