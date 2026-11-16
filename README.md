# Mebisoft

## Requirements

- Node.js 24 LTS (see `.nvmrc`)
- pnpm 12.10.1 (pinned in `package.json`)
- Next.js 16.4.6 and React 19.3.1

```bash
nvm install
nvm use
npm install -g pnpm@12.10.1
pnpm install --frozen-lockfile
```

On first setup, copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

For local development, set `NEXT_PUBLIC_APP_URL` and `NEXTAUTH_URL` in
`.env.local` to `http://localhost:3008`. Keep the API URL and credentials for
the environment you intend to use. `.env.local` is ignored by Git and Docker.

The Mebisoft domains in the environment templates are examples. Replace them
with the real frontend/API URLs before connecting to a deployed environment.

Set `NEXTAUTH_SECRET` to a unique random value before running production or
authentication smoke tests. Generate one with `openssl rand -base64 32` and
save it in `.env.local`. Configure the Google/Facebook client IDs and secrets
from `.env.example` to test actual OAuth sign-in.

```bash
pnpm dev
```

The development server runs at `http://localhost:3008`.

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm build
```

With `pnpm dev` or `pnpm start --port 3008` running, check the pages, locale
redirects, CSS assets, and NextAuth endpoints:

```bash
pnpm test:smoke
```

Set `SMOKE_BASE_URL` to test a server on another address or port.

Next.js 16 uses Turbopack by default. Request cookies are read asynchronously,
the locale redirect is in `src/proxy.ts`, and next-intl's request configuration
is in `src/i18n/request.ts`. Linting uses the ESLint CLI and
`eslint.config.mjs` instead of `next lint`.

Dependency build permissions are shared in `pnpm-workspace.yaml`. When adding
a dependency with an unapproved build script, review it with
`pnpm approve-builds` and commit the updated workspace configuration.

## Docker

The image uses Node.js 24 and pnpm 12.10.1. Supply public URLs at build time:

```bash
docker build \
  --build-arg NEXT_PUBLIC_APP_URL=https://mebisoft.example \
  --build-arg NEXT_PUBLIC_API_URL=https://api.mebisoft.example \
  -t mebisoft .
```

Supply authentication credentials at runtime through your deployment
configuration. Local dependencies, build output, and `.env.local` are excluded
from the image build context.

## Features

This workspace uses [shadcn](https://github.com/shadcn)'s Next.js app structure from [shadcn/ui](https://ui.shadcn.com/).

- Next.js 16 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui (Radix UI + Tailwind)
- Prettier (w/ auto sort imports and tailwind classes)
- Typesafe env, icons, and config
