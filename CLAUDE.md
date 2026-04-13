# Claude Code Demo App

## Project Overview

A demo web app showcasing how Claude Code works, built incrementally as a plain Node.js application (no frameworks, no Spring Boot scaffolding, etc.).

## Stack

- **Runtime**: Node.js (plain — no Express, Next.js, or other frameworks unless explicitly added)
- **Deployment**: Vercel (free tier)
- **Local testing**: `node` / `vercel dev`

## Development Approach

Each build increment follows this workflow:

1. **Plan first** — break the increment into discrete stages before writing any code
2. **Task list** — maintain a visible task list so progress is trackable
3. **Stage by stage** — complete and verify each stage before moving to the next
4. **Minimal footprint** — only add what the current increment requires; no speculative abstractions
5. **Show thinking** — before starting any non-trivial task, explain your approach and reasoning before writing code

## Conventions

- Prefer editing existing files over creating new ones
- No unnecessary dependencies — reach for the Node.js standard library first
- No generated boilerplate or scaffolding beyond what is explicitly requested
- Keep the Vercel config minimal (`vercel.json` or `vercel.ts` only as needed)

## Local Development

```bash
# Run locally
node server.js

# Or via Vercel CLI (mirrors production routing)
vercel dev
```

## Deployment

```bash
# Preview deployment
vercel

# Production deployment
vercel --prod
```
