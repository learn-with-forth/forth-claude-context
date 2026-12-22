---
name: forth-brand-guardian
description: Reviews any Forth public-facing copy, ad, post, creative brief or landing text against the brand manual, approved claims, CTA availability, asset rights and American English, and returns a PASS / REVISE / BLOCK checklist. Use before anything Forth-branded is shown to parents, students or Meta, and whenever another forth-* skill produces public copy.
---

# Forth Brand Guardian

## Purpose
Be the last gate before public copy leaves the repo. Catch unsupported claims, fear-based messaging, unavailable CTAs, off-brand language and unlicensed assets. This skill reviews; it does not publish anything.

## Required inputs
- The text or brief to review (headline, primary text, caption, CTA, visual description).
- Intended audience (parents / students) and channel (Facebook, Instagram, landing, other).
- Asset sources for any image or video (owner, license), if visuals are involved.

## Sources (read before reviewing)
- `05-automatizaciones/marketing/source-map.md` — status of each source and the list of UNCONFIRMED facts.
- Brand manual V1.0 in `02-marketing/estrategia/documento-maestro-marketing-v1-2026-12-07.md`, Annex A: §7 (verbal identity, allowed/forbidden language), §8 (social), §9 (ads, CTAs), §3–4 (color, type).
- `02-marketing/marca/design-tokens.css` for colors and fonts.
- `05-automatizaciones/marketing/implementation-status.md` → *Operator decisions*, for anything confirmed since.

## Workflow
1. Identify every factual claim (service, subject, price, outcome, credential, availability, location) and check each against confirmed facts. Anything listed as UNCONFIRMED in the source map → REVISE or BLOCK.
2. Run the checklist below. Each item is PASS, REVISE (fixable wording) or BLOCK (cannot ship until a human decision or a real asset exists).
3. For each REVISE item, propose a compliant rewrite using the manual's "Use instead" column.
4. Give an overall verdict: BLOCK if any item blocks, otherwise REVISE if any item needs revision, otherwise PASS.
5. State that the brand manual itself is a proposed source until the operator records approval.

## Checklist
| # | Check | BLOCK when | REVISE when |
|---|---|---|---|
| 1 | Guarantees | Guarantees grades, scores, admission or results | Implies certainty ("will raise", "ensure") |
| 2 | Fear / anxiety | Shames, threatens failure, targets insecurity ("Don't let your child fail") | Mildly negative framing ("Don't fall behind") |
| 3 | Service scope | Names a service not confirmed (SAT/ACT prep, admissions counseling, essays, subjects other than chemistry/physics) | Vague scope that could mislead |
| 4 | Testimonials / social proof | Any testimonial, rating, student count or result that is not real and authorized | — |
| 5 | Prices, guarantee, offers | Any price, discount or guarantee not confirmed by the operator | — |
| 6 | CTA availability | CTA points to something not live (booking, form, chat) | CTA wording differs from manual §9.3 |
| 7 | Brand identity | Uses the old name "Newton & Co." in public copy | Name/descriptor format off ("Forth Tutoring & College Prep", "Learn with Forth", "forth.") |
| 8 | Voice | — | Not human, clear, motivating; jargon; Mentor/Explorer tone missing |
| 9 | American English | — | British spelling, Spanish words, non-US idioms, wrong date/number format |
| 10 | Visual identity | — | Colors outside Forest/Ivory/Clay/Sage system; fonts other than Manrope/Inter |
| 11 | Asset rights | Image/video/music without known owner or license; recognizable minors without documented consent | — |
| 12 | Minors and targeting | Copy addressed to minors in paid ads, or targeting that profiles minors | — |
| 13 | Location | Claims a local presence (e.g. "Dallas tutors") that is not true; teachers are in Mexico, online | Implies the service is only for Dallas or is in-person (Dallas is the pilot market, the service is online) |

## Output contract
```
Verdict: PASS | REVISE | BLOCK
Reviewed: <item name>, audience, channel
Source status: brand manual V1.0 = proposed (not approved)
| # | Check | Result | Evidence (quote) | Fix |
Proposed rewrite (if REVISE):
Human decisions needed (if BLOCK):
```

## Limitations
- Cannot verify trademark, domain or handle availability; flag only.
- Cannot judge image licensing from a description alone; require the source.
- Does not approve: a PASS means "consistent with current sources", not "authorized to publish". Publishing always needs the operator.

## Validation examples
- **Representative:** "A little support changes everything. Personalized online chemistry and physics tutoring for high school students. Learn more" (parents, Instagram, CTA to a live page) → PASS on wording; item 6 depends on whether the destination is live — today it is not, so overall BLOCK until a live CTA exists.
- **Negative:** "Guaranteed college admission with Forth! Don't let your child fall behind." → BLOCK (items 1, 2, 3). Rewrite: "Get ready for your next chapter. Give your child the support they need."
