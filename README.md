# EduBridge

**Discover Opportunities. Develop Skills. Build Your Future.**

A web platform that helps college students find opportunities and plan their careers.

## Features
- Registration, login, password reset and student profiles
- Dashboard with profile completion, deadlines and insights
- Opportunity search, filters and saving
- Application tracker
- Resume analyzer that runs in the browser
- Career roadmaps and skill gap analysis
- Rule-based opportunity recommendations
- Admin panel for managing opportunities

## Tech stack
React, TypeScript, Vite, Tailwind CSS, Supabase, Recharts, PDF.js

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and add your Supabase URL and publishable key
3. In the Supabase SQL Editor, run the files in `supabase/migrations` in order (001, 002, 003)
4. In Supabase, set the Site URL and redirect URLs for `/profile` and `/reset-password`
5. `npm run dev`

## Make an admin
```sql
insert into public.admins (user_id)
select id from auth.users where email = 'your-email@example.com';
```
Then open `/admin`.

## Roadmap
- [x] Phase 1: Landing page and responsive navigation
- [x] Phase 2: Authentication and profiles
- [x] Phase 3: Dashboard and opportunity explorer
- [x] Phase 4: Resume analyzer and career roadmaps
- [x] Phase 5: Skill gap analysis and recommendations
- [x] Phase 6: Admin panel and database
- [x] Phase 7: Error handling, optimisation and public page tests

### Planned
- [ ] Sync saved items and roadmap progress to the database
- [ ] Settings page and notifications
- [ ] Student and category management, detailed analytics
- [ ] Landing page statistics, How It Works and testimonials
- [ ] Optional AI assistant

## Note
Listings marked "Sample" are demonstration data, not real openings. Resume scores and match percentages are rule-based guides, not hiring predictions.
