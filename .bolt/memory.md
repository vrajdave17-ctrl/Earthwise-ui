# Project memory

## Product intent & audience

- App: **EarthWise** (earthwise-com.vercel.app) — an SDG/climate-action platform, originally an existing live site being redesigned.
- Core features preserved from original site:
  - SDG explorer/dashboard with live metrics (all 17 goals, progress bars/rings, status indicators, search).
  - Three India case studies: Bittu Tabahi's Ajnar River, Afroz Shah's Versova Beach, Jadav Payeng's Molai Forest — each with crisis vs. intervention panels, milestone timeline, global recognition, policy takeaways, protagonist + key metrics + SDG tags.
  - Community story wall where visitors share civic action (name, city, story, SDG focus) — persisted via Supabase (stories table + security rules set up in DB).
  - Viksit Bharat 2047 pledge section: 5 Panch Pran commitments, name entry, golden verifiable certificate, copy-pledge option.
- Audience: community members/volunteers engaging with sustainability action in India.

## Brand personality & voice

- Purposeful, hopeful, civic-minded; premium/modern tone, not generic.
- Highlights real people and real achievements (e.g., news ticker of case-study milestones).

## Visual design & UX direction

- Dark deep navy-green theme with glowing gradient headline in hero.
- Count-up statistics (17 goals, 1,500+ volunteers, 48k+ tons); animated live-status badge; scrolling achievements ticker.
- Sticky blurred navbar with mobile menu; scroll-reveal animations; hover effects throughout.
- Interactive SDG goal cards with animated progress rings + filter chips for community stories; click-through detail panels.
- Rich footer with full 17-goal color grid.
- Golden accent treatment for certificate visuals.

## Decisions, constraints & rationale

- Redesign rebuilt feature set from the live site rather than starting fresh; all original content preserved.
- Community wall is text-only for now — photo uploads and member sign-in/profiles from the original were intentionally omitted for simplicity; user may request them back later.
- Build passes cleanly; a Supabase import typo and leftover card style were fixed during the build.

## Open questions & assumptions

- Does the user want photo uploads and member profiles/sign-in restored for the community wall?
- Assumption: Supabase connection/credentials are available and stable for story persistence.
- Case-study data appears hardcoded (India-specific trio); unclear if user wants a CMS/admin editing flow later.