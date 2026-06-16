# Supabase Setup for Proyecto-react-frontend

This project can use Supabase to handle authentication (signup/login) and to store contact form messages.

Quick steps:

1. Create a Supabase project
   - Go to https://app.supabase.com and create a new project.
   - Create a table named `contacts` with columns:
     - `id` (bigint, identity)
     - `name` (text)
     - `email` (text)
     - `message` (text)
     - `created_at` (timestamp with time zone, default: now())

2. Get your project credentials
   - In the Supabase dashboard > Project Settings > API, copy the `URL` and `anon public` key.

3. Configure the landing page
   - Open `public/landing.html` and replace the placeholder meta tags:
     ```html
     <meta name="supabase-url" content="REPLACE_WITH_SUPABASE_URL">
     <meta name="supabase-anon-key" content="REPLACE_WITH_SUPABASE_ANON_KEY">
     ```
   - Paste the values from Supabase.

4. Optional (CORS)
   - Ensure the Supabase project allows requests from your dev host (e.g., `http://localhost:5173`) if using local dev.

5. Test
   - Run the app:
     ```powershell
     cd Proyecto-react-frontend
     npm install
     npm run dev
     ```
   - Open the landing at `http://localhost:5173/` and navigate to the Landing tab.
   - Try registering and logging in. Check the Supabase Auth users and the `contacts` table for inserted rows.

6. Using environment variables (recommended)
   - Add a local `.env` file (do NOT commit it) with the following keys:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

   - Restart the dev server after adding `.env` so `import.meta.env` picks up the values.

7. Quick troubleshooting
   - If inserts fail, check browser console network requests and Supabase table policies (RLS).

Security notes:
- The `anon` key is intended for public client usage and is safe to use in front-ends. Do not expose the `service_role` key in the client.
- Always validate and sanitize data on the server-side for production.
- For production, consider using server-side functions, RLS (Row Level Security), and server-side secrets to protect sensitive operations.

If you want, I can:
- Add a small Node/Express example that receives form submissions server-side and uses the Supabase service role key.
- Convert the landing page forms to be part of the React app (instead of the iframe) and integrate Supabase more tightly.

*** End of instructions ***
