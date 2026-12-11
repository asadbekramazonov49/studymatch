# Studymatch

Study partners and co-founders for students in Uzbekistan and beyond.
React + TypeScript + Vite + Tailwind CSS, Supabase for data. English, Russian and Uzbek.

## Run locally
```bash
npm install
npm run dev
```
Without Supabase keys the site runs in demo mode (data stays in your browser).

## Supabase
1. Create a project, enable **Authentication → Sign In / Providers → Allow anonymous sign-ins**.
2. In **SQL Editor** run `supabase.sql`, then `supabase-update.sql` (connection requests, bookings, private chats), then `supabase-admin.sql` (admin, bans). For server-side tokens run `supabase-tokens.sql`, then `supabase-tokens-keys.sql`.

### Tokens

Students earn tokens for chatting, connections, learning SAT words, drills, mock tests and focus time, and spend them on profile decorations. With `supabase-tokens.sql` installed, the database counts and checks every token: answers are graded against server-side keys, quizzes, mocks and focus sessions must really take their time, daily limits apply, and decorations that were not bought are removed from profiles. Without it the app falls back to counting tokens in the browser.

After changing questions in `src/prep.ts` or prices in `src/tokens.ts`, run `npm run tokens:keys` and run the new `supabase-tokens-keys.sql` again.
3. Add two repository secrets on GitHub: `VITE_SUPABASE_URL` (just `https://xxxx.supabase.co`) and `VITE_SUPABASE_ANON_KEY`.
4. Push to `main`; the workflow builds and deploys to GitHub Pages.

## Notes
- Calls use WebRTC with Supabase Realtime for signalling and a public STUN server. Some strict networks need a TURN server.
- University ranks come from QS World University Rankings 2027 (top 100 and ties). Extend the list in `src/App.tsx` (`QS` block).
- Texts live in `src/i18n.ts` (UI) and `src/data.ts` (majors, guides, schools).

## Admin
1. Supabase → Authentication → Users → Add user (email + password, tick *Auto Confirm User*). Copy the user's UID.
2. SQL Editor: `insert into public.admins (user_id) values ('THE-UID');`
3. On the site, click the small “admin” link at the bottom and sign in.
Admins can delete members/files/essays, ban users, edit university admission details, and create practice tests from PDF or pasted text.

## Sign-in
- Google: Google Cloud Console → OAuth client (Web). Authorized redirect URI: `https://<project-ref>.supabase.co/auth/v1/callback`. Paste Client ID/Secret into Supabase → Authentication → Sign In / Providers → Google. Publish the consent screen.
- Supabase → Authentication → URL Configuration: set Site URL and Redirect URLs to your site address.
- Email + password works instantly if *Confirm email* is off. Magic links and confirmation emails need your own SMTP (Supabase's built-in mailer is heavily limited).

### Sign-in

Turn on **Authentication → Sign In / Providers → Allow anonymous sign-ins** so visitors can browse, chat and earn tokens right away. Without it, people must sign up with email first.

### Calls and screen sharing

Voice and video calls use WebRTC with Supabase Realtime for signalling. During a call, the screen button shares your screen (desktop browsers; phones cannot share their screen from a browser). Calls between some mobile networks need a TURN relay: add `VITE_TURN_URL` (comma-separated `turn:` URLs), `VITE_TURN_USER` and `VITE_TURN_PASS` as repository secrets, for example from a free Metered or Cloudflare TURN account.

