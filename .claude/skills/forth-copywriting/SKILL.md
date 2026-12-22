---
name: forth-copywriting
description: Writes Forth ad and social copy in American English — headline, primary text, caption and CTA — with parent-focused and student-focused variants, using only confirmed claims and available CTAs, then runs it through forth-brand-guardian. Use for Meta ads, Instagram/Facebook posts, landing sections or any public Forth text.
---

# Forth Copywriting

## Purpose
Produce ready-to-review copy variants that sound like Forth (Mentor 70 % / Explorer 30 %: human, professional, motivating, clear) and never rely on fear or unsupported claims.

## Required inputs
- Objective (awareness, consideration, leads, conversations) and channel/placement.
- Audience: parents, students, or both.
- Creative route if relevant. Dallas pilot V1.1: **A Aspirational** (= manual's What's Next) and **B Parental** (= manual's Human Support), both for parents; see `02-marketing/estrategia/dallas-pilot-campaign-v1.1-2026-12.md` §5. Manual §9.2 routes for other work: Human Support, What's Next, Confidence, Progress.
- Destination and whether it is live (decides the CTA).

## Sources
- Brand manual (Annex A of the marketing master doc): §7.2 pillars, §7.3 audience messages, §7.4 allowed/forbidden language, §8.4 template families, §9.1 ad anatomy, §9.2 routes, §9.3 CTAs.
- `05-automatizaciones/marketing/source-map.md` for UNCONFIRMED facts.
- Confirmed service wording (phase 1, operator decision 2026-12-21; more subjects later): *personalized online 1:1 tutoring in chemistry and physics, including AP, for high school students*. College prep: only "get ready for what's next"-level wording until scope is confirmed.

## Workflow
1. Confirm the CTA is available; if not, write the copy but mark CTA as `[CTA pending live destination]`.
2. Draft 2–3 variants per audience. Each ad variant answers: who we are, what we offer, for whom, the benefit, the next step.
3. Respect lengths: headline ≤ 40 characters; primary text first 125 characters carry the message; caption ≤ 2,200 characters with the hook in line one; ≤ 3 hashtags unless asked.
4. Parents: confidence, support, clarity, preparation. Students: independence, closeness, self-assurance; no paid ads aimed at minors.
5. Run `forth-brand-guardian` on every variant and include the verdict.

## Output contract
For each variant:
```
Variant <id> — audience, route, placement
Headline:
Primary text:
Caption (organic only):
CTA: <manual §9.3 CTA> → <destination, live yes/no>
Hypothesis: <what this variant tests>
Brand guardian: PASS | REVISE | BLOCK (+ items)
```
Close with a short Spanish note for the operator on what needs their decision.

## Limitations
- No testimonials, statistics, prices, credentials or outcomes unless real and confirmed.
- Does not publish or schedule.
- Translation back to Spanish is for review only; the public copy is the English version.

## Validation examples
- **Representative:** Route A, parents, Instagram feed, Learn more → e.g. "A little support changes everything." / "Personalized online chemistry and physics tutoring that meets your student where they are." Guardian: BLOCK on item 6 until a live destination exists; otherwise PASS.
- **Negative:** "Write an ad saying our tutors raise grades by two letters in a month, with a parent testimonial." → Decline the claim and the invented testimonial; offer a progress-focused variant ("Progress, not perfection.") and note that real testimonials need pilot students' consent.
