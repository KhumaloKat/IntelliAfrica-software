# Recon map: LaunchCode learners page (web)

Scope: the public learners marketing page only — header pattern noted, hero, proof row, three-step band, two career-path panels, programme cards, and the closing ask. Not their employer site, donor site, job board, application system, or graduate stories.
For: IntelliAfrica’s existing academy, using IntelliAfrica programmes and colours. This is not a second LaunchCode and it does not claim their outcomes.
Date: 2026-11-26

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | learners marketing page | https://www.launchcode.org/learners | hero, proof figures, steps, two paths, course cards, footer. Read in the browser. |
| 2 | reference views | session screenshots | layout reference only; not saved into the public site |

No help centre, pricing page, changelog, store listing, or signed-in account was used. Public page only. Their JavaScript and network calls were not saved.

## Core loop

A visitor understands there are two ways into technical work, picks a programme, and asks to join. Their hiring-partner network, salary claims, and free-tuition promise are not part of this loop.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Learners | /learners | Explain the offer and route to a programme | header, two-column hero, proof row, step cards, path panels, programme cards, footer | filled desktop |
| S02 | Programme | linked from a card | One programme in the existing catalogue | existing programme page | not re-opened in this pass |
| S03 | Enquiry | linked from the closing ask | Ask about a place | existing contact form | not re-opened in this pass |

States not seen, so not claimed: form error, form success, empty catalogue, signed-in learner, mobile menu open.

## Flows

```
F01 Visitor opens a programme
    S01 learners -> path or programme card -> S02 programme
    happy path clicks: 1
    edge: narrow screen stacks the cards

F02 Visitor asks about a place
    S01 learners -> closing link -> S03 contact
    happy path clicks: 1
    edge: they can also use the existing header contact link
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| Header | existing site header | default | S01 |
| Primary button | filled pill | default | S01 |
| Secondary button | dark pill | default | S01 |
| Hero | text column plus a panel | filled | S01 |
| Proof row | four figures | filled | S01 |
| Step card | white, one highlighted | filled | S01 |
| Path panel | text side plus a colour panel with role chips | filled | S01 |
| Programme card | kicker, title, summary, facts, learning list, button | filled | S01 |
| Wide programme card | colour panel plus learning list and one button | filled | S01 |

## Inferred data model

```
Programme  slug, title, summary, domain, level, format, duration, effort, outcomes
           evidence: S01 cards and the existing academy catalogue
           confidence: high; IntelliAfrica already stores this in code, not in their CMS

Enquiry    existing lead form
           evidence: S03 is the current contact page
           confidence: high
```

Relationships: a programme belongs to one domain. An enquiry is not tied to a user account on the public form.

## Feature matrix

See `features.csv`. Must: 8, should: 2, could: 0, skip: 6.

## Out of scope (cannot or should not be cloned)

- Their name, logo, photographs, graduate posts, code graphic, and employer logos.
- Their statistics (careers launched, hiring partners, earnings, salary change, graduate placement rate).
- A claim that training is free or that a job is guaranteed.
- Their application and “reserve a spot” workflow. IntelliAfrica already has an enquiry form.
- Donor and employer marketing pages.

## Size

Screens 1 new, flows 2, entities 0 new. Hard parts: none beyond layout. Size: S.
