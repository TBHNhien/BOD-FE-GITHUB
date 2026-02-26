# MEBIFARM

## Use Node 20.12.2 & pnpm

Copy `.env.example` to `.env.local`

```bash
cp .env.example .env.local
```

```bash
pnpm i
```

```bash
pnpm dev
```

## Features

This workspace uses [shadcn](https://github.com/shadcn)'s Next.js app structure from [shadcn/ui](https://ui.shadcn.com/).

- Next.js 14+ `/app` router
- TypeScript
- Tailwind CSS
- shadcn/ui (Radix UI + Tailwind)
- Prettier (w/ auto sort imports and tailwind classes)
- Typesafe env, icons, and config
