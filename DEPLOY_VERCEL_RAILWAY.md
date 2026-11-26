# Deploy Frontend on Vercel + Backend on Railway

This project has a separate `frontend` (Next.js) and `backend` (Express + TypeScript).

## 1) Deploy backend to Railway

1. Push code to GitHub.
2. In Railway, create a **New Project** -> **Deploy from GitHub Repo**.
3. Set **Root Directory** to `backend`.
4. Railway should auto-detect Node.js and run:
   - Build: `npm run build`
   - Start: `npm run start`
5. Add backend environment variables in Railway:
   - `NODE_ENV=production`
   - `PORT=5000` (Railway usually injects `PORT`, but this is safe)
   - `MONGODB_URI=...`
   - `REDIS_URL=...`
   - `JWT_SECRET=...`
   - `JWT_REFRESH_SECRET=...`
   - `FRONTEND_URL=https://<your-vercel-domain>`
   - Optional for previews: `FRONTEND_URLS=https://<your-vercel-domain>,https://<another-domain>`
   - Add other required providers (`SMTP_*`, `TWILIO_*`, `RAZORPAY_*`) as needed.
6. Deploy and copy your Railway backend URL, for example:
   - `https://your-backend.up.railway.app`
7. Verify:
   - `https://your-backend.up.railway.app/health`

## 2) Deploy frontend to Vercel

1. In Vercel, import the same GitHub repo.
2. Set **Root Directory** to `frontend`.
3. Framework preset: **Next.js**.
4. Add frontend environment variables:
   - `NEXT_PUBLIC_API_BASE_URL=https://<your-railway-domain>/api/v1`
   - `NEXT_PUBLIC_API_URL=https://<your-railway-domain>/api/v1` (optional fallback)
5. Deploy.

## 3) Final wiring checklist

1. Ensure Railway `FRONTEND_URL` matches your Vercel production URL exactly.
2. If using Vercel preview deployments, set Railway `FRONTEND_URLS` with all allowed origins.
3. In Vercel, re-deploy after changing env vars.
4. Test:
   - frontend login/register calls backend successfully
   - browser has no CORS errors
   - backend health endpoint is reachable

## 4) Common issues

- CORS error:
  - Fix `FRONTEND_URL` / `FRONTEND_URLS` in Railway.
- API still calling localhost:
  - Set `NEXT_PUBLIC_API_BASE_URL` in Vercel and redeploy.
- 500 on backend start:
  - check missing `MONGODB_URI`, `JWT_SECRET`, or provider credentials.

