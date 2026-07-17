# Adrian Private Barbering

Approval-first appointment scheduling for Adrian in Northern New Jersey. This repository is packaged for deployment to Netlify using standard Next.js.

## Current release

- Responsive public website and four-step appointment-request experience
- Request tracking and clear pending-approval messaging
- Barber dashboard with approval controls, calendar workflow, metrics, and active quick actions
- PostgreSQL-ready relational schema for clients, services, requests, appointments, history, availability, notifications, calendar connections, temporary holds, and future staff
- Two-calendar Google workflow design: non-blocking private requests and private confirmed appointments

## Netlify deployment

1. Import this GitHub repository into Netlify.
2. Use `npm run build` as the build command and `.next` as the publish directory.
3. Set Node.js to 22.13.0 or newer.
4. Add the values shown in `.env.example` through Netlify’s Environment Variables screen. Never commit production secrets.
5. Deploy, then set `APP_URL` to the final HTTPS address and redeploy.

## Database

The schema targets PostgreSQL and is compatible with Netlify Database, Neon, or Supabase. After setting `DATABASE_URL`, run `npm run db:generate` to generate migrations.

## Important launch status

The website and dashboard interactions are production-build-ready, but the current forms use prototype data. Before accepting real client bookings, connect the UI to the PostgreSQL database, add administrator authentication, configure Google OAuth and both calendars, configure transactional email, implement rate limiting, and complete end-to-end security testing.

Pending requests must always start as **Pending Approval**. Only Adrian’s explicit approval may create a confirmed appointment.
