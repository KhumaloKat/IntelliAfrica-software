# Architecture: IntelliAfrica learners page

## Stack

| layer | choice | why |
| --- | --- | --- |
| web app | Next.js App Router and TypeScript | Already the site |
| styling | Existing partner CSS variables | The colour scheme is already IntelliAfrica’s |
| data | `academyProgrammes` in `src/lib/academy-programmes.ts` | The catalogue is already the source of truth |
| enquiry | Existing `/contact` form | No new enrolment system |

No new database table. Programme pages and the contact form stay as they are.

## Routes

| screen | route | data |
| --- | --- | --- |
| S01 Learners | `/learners` | catalogue grouped into AI and software |
| S02 Programme | `/training/[slug]` | existing page |
| S03 Enquiry | `/contact` | existing form |

Build order: S01 only. S02 and S03 already exist.

## Access

Public page. No new authorisation.
