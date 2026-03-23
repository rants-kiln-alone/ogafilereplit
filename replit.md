# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.
This project is **OgaFile** — a privacy-focused encrypted file sharing service and file/password vault (inspired by YeetFile).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (ESM bundle)
- **Frontend**: React + Vite (Tailwind CSS, shadcn/ui, TanStack Query)
- **Auth**: express-session + connect-pg-simple (session stored in Postgres)
- **Crypto**: Web Crypto API (client-side AES-GCM encryption)

## OgaFile Features

### Send (no account required for text)
- Upload encrypted files or text with shareable links
- Encryption key is embedded in the URL fragment (#key=...) — server never sees plaintext
- Configurable expiration (minutes/hours/days) and max downloads
- Optional password protection

### Vault (requires account)
- File storage with folder hierarchy
- All files encrypted client-side before upload
- Files uploaded in chunks (each chunk encrypted separately)

### Password Vault (requires account)
- Store login credentials (username, password, URLs, notes)
- Organized in folders
- All data encrypted client-side

### Auth
- Sign up with username or email + password
- All keys derived from password client-side using PBKDF2
- Password never sent to server — only a loginKeyHash
- Server stores encrypted private key and vault key

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── ogafile/            # React + Vite frontend (main app)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Database Schema

- `users` — accounts with hashed login key, public/private keys, vault key (all encrypted)
- `send_items` — temporary encrypted files/text for sharing
- `vault_folders` + `vault_files` — file vault structure
- `pass_folders` + `pass_entries` — password vault structure

## Routes (API under /api)

- `POST /api/signup` `POST /api/login` `POST /api/logout` `GET /api/session`
- `GET /api/account` `DELETE /api/account`
- `POST /api/send/text` — send encrypted text
- `POST /api/send/upload` — start file upload
- `POST /api/send/upload/:id/:chunk` — upload chunk
- `GET /api/send/:id` — get metadata
- `GET /api/send/:id/:chunk` — download chunk
- `DELETE /api/send/:id`
- `GET /api/vault` — root vault
- `POST /api/vault/folder` `GET /api/vault/folder/:id` `DELETE /api/vault/folder/:id`
- `POST /api/vault/upload` `POST /api/vault/upload/:id/:chunk`
- `GET /api/vault/file/:id` `GET /api/vault/file/:id/:chunk` `DELETE /api/vault/file/:id`
- `GET /api/pass` — root password vault
- `POST /api/pass/entry` `GET/PUT/DELETE /api/pass/entry/:id`
- `POST /api/pass/folder` `GET/DELETE /api/pass/folder/:id`

## File Storage

Encrypted file chunks are stored on disk at `UPLOAD_DIR` (default: `/tmp/ogafile-uploads`).
For production, set `UPLOAD_DIR` to a persistent volume.

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- Always typecheck from the root — `pnpm run typecheck`
- Run codegen: `pnpm --filter @workspace/api-spec run codegen`

## Packages

### `artifacts/ogafile` (`@workspace/ogafile`)
React + Vite frontend. Routes: `/`, `/send/:id`, `/login`, `/signup`, `/vault`, `/pass`, `/account`

### `artifacts/api-server` (`@workspace/api-server`)
Express 5 API server. Depends on `@workspace/db` and `@workspace/api-zod`.
- `pnpm --filter @workspace/api-server run dev` — dev server

### `lib/db` (`@workspace/db`)
Database layer using Drizzle ORM. Run `pnpm --filter @workspace/db run push` to apply schema changes.

### `lib/api-spec` (`@workspace/api-spec`)
OpenAPI spec + Orval config. Run `pnpm --filter @workspace/api-spec run codegen` to regenerate.
