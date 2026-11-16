# Recon map: Rand Group public website (web)

Scope: the public marketing pattern only — header, homepage sections, a service page, the overview page, the contact form, and the footer. Not their software catalogue, partner programme, awards, or client work.
For: IntelliAfrica’s existing institute site. The name, catalogue, and wording stay IntelliAfrica’s. This is not a new product and it is not a resale of their practice.
Date: 2026-11-12

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | marketing homepage | https://www.randgroup.com/ | hero, publisher strip, proof band, service cards, industries, footer |
| 2 | company overview | https://www.randgroup.com/overview/ | same hero pattern, section with image and text |
| 3 | service page | https://www.randgroup.com/evaluation-selection/ | inner hero, breadcrumb, two-column section |
| 4 | contact | https://www.randgroup.com/contact/ | form on a blue panel, consent checkbox, phone line |
| 5 | reference screenshots | replica/screens/ | layout reference only; not for the public site |

No help centre, pricing page, changelog, store listing, or signed-in account was used. Public pages only. Their JavaScript and network calls were not saved.

## Core loop

A visitor understands an offer, picks a service or industry, and sends an enquiry. That is the loop worth keeping. Their publisher partnerships and client proof are not.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Home | / | Explain the offer and route to a conversation | header, hero panel, logo strip, proof band, service-card grid, industry list, footer | filled desktop; mobile nav collapsed |
| S02 | Overview | /overview/ | Company story | same header and hero, breadcrumb, image-and-text split | filled |
| S03 | Service | /evaluation-selection/ | One service in the same frame | hero, breadcrumb, heading plus side note | filled |
| S04 | Contact | /contact/ | Capture an enquiry | blue panel, two-column fields, select, textarea, consent, pill button | empty form |
| S05 | Footer | every public page | Wayfinding | five link columns, legal line | filled |

States not seen, so not claimed: form error, form success, loading, empty search, signed-in account.

## Flows

```
F01 Visitor asks for a conversation
    S01 home -> header or hero button -> S04 contact -> submit
    happy path clicks: 2
    edge: required fields empty, consent unchecked, narrow screen uses the menu

F02 Visitor opens a service
    S01 home -> Services menu or a service card -> S03
    happy path clicks: 1
    edge: menu is collapsed under the desktop breakpoint
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| Header | desktop row, collapsed menu | default, menu open | S01–S05 |
| Primary button | red pill | default | S01–S04 |
| Outline button | blue border, white fill | default | S01 service cards |
| Hero | blue rounded panel plus a side image | filled | S01–S03 |
| Proof band | light grey rounded row of four figures | filled | S01 |
| Service card | white, large radius, title, outline button | filled | S01 |
| Text field | pill, placeholder as the label | empty | S04 |
| Select | pill | empty | S04 |
| Consent checkbox | single line | unchecked | S04 |
| Footer columns | heading plus stacked links | filled | S05 |

## Inferred data model

```
Enquiry  name, email, phone, organisation, topic, message, consent
         evidence: S04 field names and the consent checkbox
         confidence: high for the fields shown; their select options are their catalogue, not ours

Page     slug, title, summary, sections
         evidence: S01–S03 share one hero frame
         confidence: medium; this is a pattern, not a CMS schema
```

Relationships: one enquiry is not tied to a user account on the public form.

## Feature matrix

See `features.csv`. Must: 8, should: 4, could: 2, skip: 6.

## Out of scope (cannot or should not be cloned)

- Their name, logo, photographs, icons, and sentences.
- Partner marks and any claim that IntelliAfrica holds those partnerships.
- Award badges, client counts, retention rates, and years-in-business figures.
- Their software catalogue, locations, and phone number.
- Their consent wording. IntelliAfrica already has its own consent line.

## Size

Screens 5, flows 2, entities 2. Hard parts: none in this slice; payments, accounts, and the catalogue already exist on the IntelliAfrica site. Size: S for the marketing pattern. Rebuilding their whole practice would be XL and is not this project.

## Already on the IntelliAfrica site

The homepage, header, and footer already follow this frame. The live accent is still their blue and red. replica-design records that colour as a role and replaces it with IntelliAfrica’s own palette before the pattern is treated as finished. Reference screenshots stay in `replica/screens/` and are not served by the site.
