# Jotion

## Run locally

Install dependencies and start Next.js.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page opens before the workspace services are configured.

## Enable sign-in and documents

1. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` using your Clerk application's development keys.
2. Enable the [Convex integration in Clerk](https://docs.convex.dev/auth/clerk#nextjs) and copy the Clerk Frontend API URL.
3. Create or select a development project with `npx convex dev`. The CLI writes `NEXT_PUBLIC_CONVEX_URL` to `.env.local`. In the Convex dashboard, set `CLERK_JWT_ISSUER_DOMAIN` on that development deployment to the Clerk Frontend API URL. Keep `npx convex dev` running to sync the Convex functions.
4. Restart `npm run dev` and sign in via [http://localhost:3000/auth/login](http://localhost:3000/auth/login).

To enable cover and editor uploads, add `EDGE_STORE_ACCESS_KEY` and `EDGE_STORE_SECRET_KEY` from your EdgeStore project to `.env.local` and restart Next.js.

Run `npm run lint` for linting and `npm run build` to check the production build.
