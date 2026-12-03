# Project memory

## Product intent & audience

- "Mini Cookies" creator program/platform with marketing pages: home, careers, referrals, FAQs, leaderboard, about, earnings, how it works, three case studies, privacy policy, terms of service.
- Audience: prospective creators; primary conversion goal is driving users to the application form on the home page.
- Home page sections include an earnings calculator and a testimonials section; the application form section is the final conversion point (headline: "One Message Can Change Everything").

## Brand personality & voice

- Action-oriented, creator-focused, encouraging tone; uppercase imperative CTAs (e.g., "APPLY NOW").
- Conversational, low-pressure application messaging ("chill conversation," "no commitments yet").
- Tagline under the logo: "what every creator is looking for".

## Visual design & UX direction

- No logo in navbar (desktop or mobile); a single large centered logo sits in flow above content on all pages, clickable to home; tagline scales to one line on mobile, unchanged on desktop.
- Tight logo-to-first-headline padding on all pages except home.
- **Homepage header (updated):** on desktop, the navigation bar now sits ABOVE the logo, matching the other pages' order (nav links right-aligned + "Apply Now" pill). Mobile keeps the original order: logo first, then right-aligned pink pill menu button. Duplicate logo removed from hero.
- **Hero spacing deliberately compact (further tightened):** desktop top spacing reduced again so both CTAs are fully visible above the fold; desktop-only change — mobile spacing unchanged. Do not reintroduce large hero padding.
- **Hero CTAs on desktop:** "Apply Now" and "Calculate My Earnings" sit side by side in one row (desktop only). Mobile keeps stacked buttons.
- Section headlines: large bold italic with selected words highlighted in pink; numbered divider bar atop each section.
- Pink as primary accent (highlights, primary buttons, pill labels, SVG icons); outlined buttons for secondary actions; subtle dark borders on media frames.
- Apply buttons: pink primary style, centered under section content — under both earnings-page sections, each How It Works section, and the FAQ boxes.
- Testimonials: 2-per-row grid of four vertical 9:16 video placeholder boxes with pink pill labels, outlined "Case Study" buttons, centered "APPLY NOW" below.
- How It Works has four sections: 6-step process, team, growth blueprint, and a final section with its own apply button.
- **Toast notification card:** three-line stacked layout — action text (light text, 600 weight, ~13.5px/13px mobile), country row with 12px pink location-pin SVG icon (secondary text, 12px/500), and muted UTC-relative timestamp (~11.5px). Card: solid dark background, 1px subtle border, clean drop shadow — no backdrop-filter blur (it softened text on mobile). Width `max-content` with min 240px, max 380px desktop / calc(100vw - 32px) mobile; padding 12px 16px. Close button × top-right with 24px touch target. Antialiased fonts, geometricPrecision rendering, entrance animation settles on integer translate3d coordinates to avoid sub-pixel blur. Position: bottom-left (20px) desktop; centered bottom 16px on <640px.

## Decisions, constraints & rationale

- All "Apply Now" buttons site-wide link to the home-page application form anchor (single conversion path). Cross-page anchor links needed the home page to re-run the scroll after load (and again after image load) because the SPA renders content after navigation.
- Careers role application buttons, the case-study submission form, and the referrals page's own form are intentional exceptions — they link to their own flows, not the home-page form.
- Apply buttons reuse the shared button component; logo placement via shared layout. Homepage header intentionally diverges from the shared layout: desktop nav-above-logo order and desktop-only side-by-side hero CTAs were explicitly requested; mobile layout preserved as-is.
- Standalone CTA section deleted; copy relocated to application form section.
- Hero spacing tightened twice per user request so both CTAs are fully visible above the fold — user explicitly deprioritized the earlier "calm, uncluttered hero" spacing.
- Testimonial video boxes are intentional empty placeholders — do not add video players yet.
- Toast notification engine: deterministic UTC-synchronized system (visual design rewritten separately; logic untouched):
  - One global event every 2–3 minutes (120–180s), scheduled at a fixed second derived from a seeded hash of the UTC time window; all devices see identical events simultaneously ("Just now" only if within last 30s of real UTC time).
  - On landing between events: 8s after page load, show 1 recent past event with live-computed age ("1 min ago"/"2 min ago"); event timestamp stored so age computes live at render.
  - Copy pool: only "New application submitted" and "New discovery call scheduled", formatted "{Action} — {Country}" with UTC timestamp. Country chosen deterministically from UTC seed with exact weights: UK 30%, US 30%, Canada 10%, Germany 10%, Australia/Netherlands/Austria/Sweden/Finland 4% each; consecutive repeats allowed.
  - Motion: slide in with single subtle spring bounce (cubic-bezier(0.34, 1.56, 0.64, 1)), hold 4.5s, fade out.
  - Session controls: hard cap of 3 notifications per visit; shown eventIds tracked in localStorage (never shown twice to same browser); × close button dismisses only the visible toast, never mutes future notifications.
  - Toast restyle was explicitly scoped to visuals only; preserve the UTC sync logic whenever touching this component.
- Build/lint/type checks pass after homepage restructure, header order + CTA row change, spacing tightening, toast engine rewrite, and toast restyle.

## Open questions & assumptions

- Testimonial video sources and case study link targets undefined.
- Exact testimonial copy beyond placeholders pending; referrals page content details not fully documented.
- Further tightened desktop hero spacing may still need fine-tuning on some desktop viewport heights.