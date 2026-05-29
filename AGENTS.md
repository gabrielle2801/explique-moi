# Explique-moi — Project Instructions

## Product

Explique-moi is a French educational web app for children aged 5 to 8.

The app answers children's questions with short, age-adapted explanations and simple activities.

The product must feel:
- premium
- warm
- trustworthy
- child-friendly
- parent-approved
- calm
- non-addictive
- ad-free

The target user who pays is the parent.
The target user who interacts is the child.

## Audience

Children: 5 to 8 years old.
Parents: French-speaking families.

## Editorial principles

Answers must be:
- simple
- natural
- oral
- reassuring
- non-encyclopedic
- adapted to the child’s age
- free from unnecessary jargon
- non-moralizing
- curiosity-driven

## UX principles

The interface must be:
- simple enough for a child
- reassuring for a parent
- visually premium
- not overloaded
- not gamified aggressively
- not school-like
- not babyish

Avoid:
- too many colors
- dark patterns
- aggressive upsell
- adult search-engine feeling
- excessive badges or rewards
- cluttered layouts

## Visual direction

Use a warm premium design:
- soft cream backgrounds
- pastel yellow
- sky blue
- mint green
- coral accents
- large rounded cards
- gentle shadows
- readable typography
- spacious layout
- child-friendly icons

No Tailwind unless already used in the project.
Follow the existing project styling approach.

## Premium model

Free users:
- 1 free question per day

Premium users:
- unlimited questions
- access to history
- favorites
- missions
- child profiles

Pricing:
- Monthly: 3.99 €/month
- Yearly: 30 €/year

The yearly plan should be highlighted as recommended.

Premium should be presented as:
"A safe and unlimited curiosity companion for children."

Not as:
"Unlock blocked features."

## Payment

Stripe will be used.
Use Stripe Checkout and Stripe Customer Portal.
Avoid custom payment UI for V1.

## Technical constraints

- Next.js
- TypeScript
- Keep code modular
- Avoid unnecessary dependencies
- Maintain existing dataset architecture
- Do not break the question engine
- Do not modify editorial data unless explicitly requested
- Always run build/typecheck/lint when available

## Expected workflow

For every implementation task:
1. Inspect relevant files.
2. Propose a short plan.
3. Make minimal focused changes.
4. Run checks.
5. Summarize modified files and verification result.

Do not make broad rewrites unless explicitly requested.