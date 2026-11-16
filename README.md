# MEBIPHA

## Use Node 20.12.2 & pnpm 12.10.1

Install the pnpm version pinned in `package.json`:

```bash
npm install -g pnpm@12.10.1
pnpm --version
```

Copy `.env.example` to `.env.local`

```bash
cp .env.example .env.local
```

```bash
pnpm install --frozen-lockfile
```

```bash
pnpm dev
```

Dependency build permissions are shared in `pnpm-workspace.yaml` and used by
local installs and Docker builds. When adding a dependency with an unapproved
build script, run `pnpm approve-builds`, review the packages to allow, and commit
the updated `pnpm-workspace.yaml` with the dependency changes.

## Features

This workspace uses [shadcn](https://github.com/shadcn)'s Next.js app structure from [shadcn/ui](https://ui.shadcn.com/).

- Next.js 14+ `/app` router
- TypeScript
- Tailwind CSS
- shadcn/ui (Radix UI + Tailwind)
- Prettier (w/ auto sort imports and tailwind classes)
- Typesafe env, icons, and config
