# Vehiql: AI car marketplace

Next.js 15, Clerk (auth), Supabase (Postgres + image storage), Prisma, Arcjet, Gemini, Tailwind and shadcn/ui.

## Deploy for free (Vercel Hobby + Supabase Free + Clerk Free)

1. **Supabase**: create a project. Under *Connect -> ORMs -> Prisma* copy `DATABASE_URL` (pooled, port 6543, add `?pgbouncer=true`) and `DIRECT_URL` (port 5432). Under *Project Settings -> API* copy the project URL and the `service_role` key.
2. **Clerk**: create an application. Copy the publishable and secret keys.
3. **Gemini**: create a key at https://aistudio.google.com/apikey.
4. **Arcjet**: create a site at https://app.arcjet.com and copy the key.
5. **Vercel**: push this folder to GitHub, import it at https://vercel.com/new, and add every variable from `.env.example`. Deploy. The build runs `prisma migrate deploy` and creates the tables.
6. **Supabase SQL editor**: run `prisma/setup.sql` once. It creates the `car-images` bucket, turns on row-level security and seeds the opening hours.
7. **Clerk**: add your Vercel URL under *Domains* if asked. Sign up on the live site, then run the `update "User" set role = 'ADMIN' ...` line at the bottom of `setup.sql` to become an admin.

## Local development

```
cp .env.example .env   # fill in values
npm install
npx prisma migrate deploy
npm run dev
```
