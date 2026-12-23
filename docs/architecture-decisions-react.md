# Architecture decisions — React frontend (Point 2)

Status: **Accepted (phase 1 React SPA)**  
Related: `exp-request.txt`, `docs/architecture-decisions-webservice.md`  
Scope: Point 2 React SPA only (Angular = Point 3; Next.js SSR = Point 4; CV / tests UI = later phases)

---

## Context

Build a learning-oriented React SPA that consumes the Nest webservice (`/api/v1`). Focus is on clear frontend architecture — component organization, state, services, routing, forms, and role-based UI — so the app can expand in phase 2 (CV) and phase 3 (tests) without a rewrite. Structure should stay comparable to a future Angular twin for learning comparison.

---

## Decisions

### AD-R01 — Scaffold / tooling

| Choice | **Vite + React + TypeScript** SPA |
| --- | --- |
| Location | Sibling folder **`web-react/`** (see webservice AD-11) |
| Alternatives | CRA; Next.js from day one |
| Why | Fast local DX for an SPA; TypeScript matches the API; Next.js stays Point 4 so SSR is a deliberate later comparison |

**Dev defaults (when scaffolding)**

| Item | Decision |
| --- | --- |
| Path alias | `@/` → `src/` |
| API base | Env `VITE_API_BASE_URL` and/or Vite proxy to `http://localhost:3000` |
| UI language | English; **no i18n** in phase 1 |
| Lint/format | ESLint + Prettier |
| Testing | Vitest + React Testing Library — **deferred** until after first auth/users slice |

---

### AD-R02 — Project organization

| Choice | **Feature-based** folders |
| --- | --- |
| Alternatives | Global layer folders only (`components/`, `hooks/`, `services/`); Feature-Sliced Design (FSD) |
| Why | Mirrors Nest feature modules; add `features/cv` / `features/tests` later without reshuffling; closer to Angular feature folders for Point 3 comparison |

**Rejected: FSD** — strong for large products, too much ceremony for this learning app.  
**Rejected: pure layers** — fine for tiny apps; becomes hard to navigate as roles and domains grow.

**Folder sketch**

```text
web-react/src/
  app/              # providers, router, root layouts
  pages/            # thin route entries that compose features
  features/
    auth/
    users/
    disciplines/
    topic-groups/
    topics/
    pdps/
    user-topics/
  shared/           # api client, ui wrappers, hooks, types, utils, auth helpers
```

**Ownership rule:** a feature owns its API functions, Query hooks, forms, and feature-specific components. Only truly cross-cutting pieces go in `shared/`.

---

### AD-R03 — State management

| Choice | **Split:** TanStack Query (server/API data) + Zustand (auth/session/UI) |
| --- | --- |
| Alternatives | Redux Toolkit (+ RTK Query); React Context only; Zustand + raw `fetch`/`useEffect` |
| Why | Query teaches modern cache/loading/invalidation; Zustand keeps session state small without Redux boilerplate |

**Rules**

| Concern | Tool |
| --- | --- |
| Lists, detail, mutations (users, topics, PDPs, …) | TanStack Query |
| Logged-in user, role, token helpers; light UI prefs | Zustand |
| Ephemeral form/wizard local UI | Component state (or RHF) |

Do **not** put API entity lists in Zustand.

**Rejected: Redux** — valid enterprise pattern and closer to NgRx, but heavier for phase 1 learning. Can be a later experiment.  
**Rejected: Context-only global store** — fine for auth alone; poor fit for all server data.

---

### AD-R04 — API client

| Choice | **Thin typed client** (`fetch`) + **hand-written DTOs** aligned to Swagger |
| --- | --- |
| Contract | Nest OpenAPI at `/docs`; REST prefix `/api/v1` |
| Alternatives | OpenAPI codegen; axios-only with minimal types |
| Why | Learn the contract by hand; keep control of request/error shape; regenerate-from-Swagger can be revisited if drift becomes painful |

**Client behavior (phase 1)**

- Attach `Authorization: Bearer <accessToken>` on authenticated calls
- On **401**: attempt **one** refresh via `POST /api/v1/auth/refresh`, then retry; if refresh fails → clear session and redirect to login
- Map API errors into a small shared error type for UI toasts/forms

---

### AD-R05 — Forms

| Choice | **React Hook Form + Zod** |
| --- | --- |
| Alternatives | Formik + Yup; controlled React state only |
| Why | Performant forms, clear schema validation, good fit with TypeScript; Zod schemas can mirror API DTO fields for learning |

Typical pattern: Zod schema → `zodResolver` → RHF → submit mutation via TanStack Query.

---

### AD-R06 — Browser token storage

| Choice | Access token **and** refresh token in **`localStorage`** |
| --- | --- |
| Alternatives | `sessionStorage`; access in memory + refresh in storage; httpOnly cookies |
| Why | Simplest SPA learning path; survives full page reload; matches current API (stateless JWT, no cookie auth yet) |

**Trade-off accepted:** tokens are readable by JS (XSS risk). Mitigate with normal SPA hygiene; production-hardening may move to httpOnly cookies later (**requires API changes** — out of phase 1).

**Session flow**

1. Login → store tokens in `localStorage`; put user summary (`id`, `role`, `name`, …) in Zustand  
2. App boot → rehydrate tokens from `localStorage`; restore or refetch session user as needed  
3. Logout → clear storage + Zustand; call `POST /api/v1/auth/logout` best-effort (client discard is the real effect under API AD-05)

---

### AD-R07 — Routing

| Choice | **React Router** (v6/v7) with a **route config** and **nested layouts** |
| --- | --- |
| Alternatives | File-based route plugins; other routers |
| Why | Explicit routes are easy to reason about with role guards; nested layouts separate public auth chrome from the authenticated app shell |

**Layout tree (conceptual)**

```text
/login                          → public AuthLayout
/* (authenticated)              → AppShellLayout (nav, outlet)
    /                           → home / dashboard
    /users, /disciplines, ...   → feature pages
```

---

### AD-R08 — Role-based UI / access

| Choice | **Two layers:** route guards **and** UI capability helpers |
| --- | --- |
| Alternatives | Route guards only; UI hiding only |
| Why | Guards stop deep-links to forbidden pages; `CanAccess` / `useCan` hide menus and actions the role must not see. API remains the source of truth for enforcement |

**Roles** (align with webservice AD-06): `SUPER` · `MANAGER` · `PDP` · `USER`

**Capability matrix (phase 1 UI)**

| Capability | SUPER | MANAGER | PDP | USER |
| --- | --- | --- | --- | --- |
| Users CRUD / relations | yes | managed subtree | read associated | own profile only |
| Disciplines / topic groups / topics admin | yes | as product allows | edit topic **descriptions** | — |
| Lock/unlock user topics | yes | yes | — | — |
| PDP documents CRUD | yes* | — | for associated users | — |
| Check/uncheck own topics (when unlocked) | as user | as user | as user | yes |

\* SUPER inherits manager/admin powers per product brief; exact PDP associations follow API rules.

Shared helpers live under `shared/auth` (e.g. `useCan`, `<CanAccess roles={...}>`). Feature nav items declare required roles.

---

### AD-R09 — UI stack

| Choice | **MUI for components** + **Tailwind for layout/spacing/page structure** |
| --- | --- |
| Alternatives | MUI only; Tailwind + headless only |
| Why | Matches `exp-request.txt`; MUI speeds tables/dialogs/forms; Tailwind keeps page composition flexible |

**Practice:** thin wrappers in `shared/ui` when the same MUI pattern repeats. Prefer MUI theme for brand colors where components need it; use Tailwind utilities for flex/grid/spacing on pages.

---

### AD-R10 — Delivery / information architecture

| Choice | **Document full phase-1 IA now**; **implement screens incrementally** starting with auth + users |
| --- | --- |
| Why | Architecture and nav stay coherent while the API grows module by module |

**Implementation order**

1. Scaffold Vite app + MUI + Tailwind + Router + Query + Zustand  
2. Auth (login, refresh, logout, guarded shell, role-aware nav)  
3. Users list/CRUD according to role (matches API available today)  
4. Remaining phase-1 features as API modules land: disciplines → topic-groups → topics → user-topics → pdps  

---

## Phase-1 information architecture

### Public

| Route | Purpose | Roles |
| --- | --- | --- |
| `/login` | Username + password login | anonymous |
| `/topics/:slug` | Canonical topic lesson | anonymous (comments require login) |
| `/topic-groups/:slug` | Canonical topic-group catalog | anonymous |

### Authenticated shell

| Route (illustrative) | Purpose | Typical roles |
| --- | --- | --- |
| `/` | Home / simple dashboard | all authenticated |
| `/profile` | Edit own personal data | all authenticated |
| `/users` | User list / manage | SUPER, MANAGER (scoped), PDP (read associated) |
| `/users/:id` | User detail / edit | per capability matrix |
| `/disciplines` | Discipline CRUD | SUPER (+ manager rules as product allows) |
| `/topic-groups` | Topic group CRUD | SUPER (+ …) |
| `/topics` | Topic CRUD / description edit | SUPER; PDP (descriptions) |
| `/users/:id/topics` | User↔topic check/lock UI | SUPER, MANAGER, owning USER |
| `/users/:id/pdps` | PDP history / CRUD | SUPER, PDP (associated) |

Exact path names can be adjusted at scaffold time; keep feature boundaries stable.

### Out of phase-1 UI (placeholders in docs only)

- CV edit/view (phase 2)  
- Tests assign / take / results (phase 3)  

---

## Phase 1 non-goals

Confirmed out of scope for the first React slice:

- Next.js / SSR (Point 4). Public catalog pages stay client-rendered in this Vite SPA; a later Point 4 architecture change can SSR the same routes.  
- Angular twin (Point 3) / Vue (Point 5)  
- OpenAPI codegen (AD-R04 rejected it for now)  
- Redux or Context-as-global-server-store  
- httpOnly cookie auth (needs API support)  
- CV and test screens  
- i18n  

---

## Alignment with webservice

| Frontend concern | API counterpart |
| --- | --- |
| Login / refresh / logout | AD-05 endpoints |
| Roles in UI | AD-06 |
| Manager-scoped user lists | AD-07 (when API enforces) |
| Domain screens | AD-08–AD-10 entities |
| App folder `web-react/` | AD-11 |

Default local seed for manual UI testing: `superadmin` / `super/1234` (SUPER).

---

## Open items

1. Exact home/dashboard content for each role (minimal vs shortcut tiles)  
2. Whether PDP “topic description edit” is a dedicated topics screen or inline on detail  
3. When to introduce Vitest + RTL (recommended after auth + users)  
4. Revisit OpenAPI codegen if hand DTOs drift too often from Swagger  

---

## Change log

| Date | Change |
| --- | --- |
| 2026-09-29 | Initial decisions from collaborative Q&A; document status → Accepted (phase 1 React SPA) |
| 2026-12-23 | Public canonical topic and topic-group pages; SSR deferred to Point 4 |
