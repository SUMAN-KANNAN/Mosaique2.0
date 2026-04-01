# Mosaique 2.0 — Claude Code Instructions

## Project Overview

**Company:** Mosaique Private Limited
**Location:** Malleshwaram, Bengaluru, Karnataka 560003
**Business:** Japan job placement & Japanese language training
**Developer:** Suman Kannan (FullStack IoT and Embedded Engineer)
**Goal:** Transform from a campus-only brand into a nationally discoverable platform

---

## Domains

| Site | Domain | Purpose |
|---|---|---|
| Main Website | mosaique.link | Company — Services, Blog, Career, R&D, Partner |
| Academy | nihon-go.academy | Japanese language & technical training |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) + React + TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Backend | Django 5 + Django REST Framework |
| Database | PostgreSQL |
| Cache / Queue | Redis + Celery |
| File Storage | Amazon S3 (pre-signed URLs, never public) |
| Auth | SimpleJWT (JWT-based) |
| Automation | n8n (self-hosted) |
| Analytics | Google Analytics 4 + internal UTM tracking |
| Deployment | AWS EC2 + Nginx + Gunicorn |
| AI | Rule-based chatbot (Phase 1) → Claude API (later) |

---

## Project Structure

```
mosaique2.0/
├── CLAUDE.md
├── backend/                        # Django project
│   ├── config/
│   │   ├── settings/
│   │   │   ├── base.py
│   │   │   ├── development.py
│   │   │   └── production.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── apps/
│   │   ├── accounts/               # Auth, users, RBAC
│   │   ├── cms/                    # Blog, Jobs, Courses, Gallery, Projects
│   │   ├── forms/                  # Enquiry, Enrollment, JobApplication, Partner
│   │   ├── analytics/              # UTM tracking, internal stats
│   │   ├── academy/                # Trainers, Alumni
│   │   ├── automation/             # Webhook triggers → n8n
│   │   └── ai/                     # Chatbot, recommendations
│   ├── requirements/
│   │   ├── base.txt
│   │   ├── development.txt
│   │   └── production.txt
│   └── manage.py
│
├── frontend/
│   ├── main-site/                  # Next.js — mosaique.link
│   └── academy-site/               # Next.js — nihon-go.academy
│
├── nginx/
│   ├── mosaique.link.conf
│   └── nihon-go.academy.conf
│
├── docker-compose.yml              # Local: Postgres + Redis
└── .env.example
```

---

## Django Apps & Responsibilities

| App | Responsibility |
|---|---|
| `accounts` | Custom user model, JWT auth, roles (ADMIN / EDITOR / HR / VIEWER) |
| `cms` | BlogPost, JobListing, Course, GalleryImage, Project, Collaborator, TrustStat, Achievement |
| `forms` | Enquiry, Enrollment, JobApplication (S3 resume), PartnerSubmission |
| `academy` | Trainer, Alumni |
| `analytics` | AnalyticsEvent (UTM, referrer, session tracking) |
| `automation` | WebhookLog, n8n trigger logic |
| `ai` | Rule-based chatbot responses, future Claude API integration |

---

## API Base URL

- Development: `http://localhost:8000/api/v1/`
- Production: `https://api.mosaique.link/api/v1/`

All APIs are versioned under `/api/v1/`.

---

## Key Coding Conventions

### Django (Backend)
- Always use `select_related` / `prefetch_related` on querysets with foreign keys
- Use `get_object_or_404` for single object lookups in views
- All models must have `created_at` and `updated_at` (use `auto_now_add` / `auto_now`)
- All models must have a `__str__` method
- Use `SlugField(unique=True)` for any publicly accessible content (blogs, courses, jobs)
- S3 file fields: never store public URLs — always generate pre-signed URLs at request time
- Celery tasks go in `tasks.py` within each app
- n8n webhook triggers go in `automation/triggers.py`
- Settings split: `base.py` → shared, `development.py` → local dev, `production.py` → AWS
- Use environment variables for all secrets (never hardcode)
- Rate limiting on all public POST endpoints (use `djangorestframework-simplejwt` + `django-ratelimit`)

### Next.js (Frontend)
- Use App Router (`app/` directory) — not Pages Router
- Every page must have `export const metadata` for SEO
- Use `generateMetadata()` for dynamic routes (blog slugs, course slugs)
- JSON-LD structured data on: Home, BlogPost, Course, JobListing pages
- `sitemap.ts` and `robots.ts` must be in `app/` root
- Google Analytics 4 via `@next/third-parties/google`
- All API calls go through `lib/api.ts` (centralized axios/fetch client)
- UTM parameters captured on page load and sent to `/api/v1/analytics/track/`
- Animations: use Framer Motion — keep them subtle and performance-conscious
- Tailwind only — no inline styles, no CSS modules unless absolutely necessary

### S3 File Handling
- Never expose S3 bucket as public
- Generate pre-signed URLs server-side with 1-hour expiry for viewing
- Upload via pre-signed PUT URLs from the frontend directly to S3
- Resume files: path pattern → `job-applications/{year}/{month}/{uuid}.pdf`
- Gallery images: path pattern → `gallery/{year}/{uuid}.{ext}`

### Environment Variables (required)
```
# Django
SECRET_KEY=
DEBUG=
DATABASE_URL=
REDIS_URL=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_STORAGE_BUCKET_NAME=
AWS_S3_REGION_NAME=

# n8n
N8N_WEBHOOK_BASE_URL=
N8N_AUTH_TOKEN=

# Google
GA4_MEASUREMENT_ID=

# Email (SES or SMTP)
EMAIL_HOST=
EMAIL_PORT=
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
```

---

## Build Phases

| Phase | Scope | Status |
|---|---|---|
| Phase 1 | Django backend — models, APIs, auth, S3, Redis, Celery | Pending |
| Phase 2 | Main site — mosaique.link (Next.js, all pages, SEO, GA4) | Pending |
| Phase 3 | Academy site — nihon-go.academy (Next.js, courses, enrollment) | Pending |
| Phase 4 | Admin dashboard (JWT protected, RBAC, charts) | Pending |
| Phase 5 | n8n automation workflows | Pending |
| Phase 6 | AI features (chatbot → Claude API, resume screening) | Pending |

---

## SEO Targets

| Keyword | Page |
|---|---|
| Japan job placement India | mosaique.link home |
| Japanese recruitment agency Bangalore | mosaique.link/services |
| JLPT training Bangalore | nihon-go.academy home |
| JLPT N3 online course India | nihon-go.academy/courses/[slug] |
| SSW visa India | mosaique.link/blog/[slug] |
| Japan jobs near me Bangalore | mosaique.link (local SEO) |

---

## Admin Roles

| Role | Access |
|---|---|
| ADMIN | Full access — all data, user management, settings |
| EDITOR | CMS only — blogs, courses, jobs, gallery |
| HR | Job applications, enrollments, partner submissions |
| VIEWER | Read-only dashboard and analytics |

---

## n8n Automation Triggers

| Event | Workflow |
|---|---|
| Course enrollment submitted | WhatsApp confirmation + Email to student |
| Job application submitted | HR WhatsApp/email notification + Auto-response to applicant |
| Partner submission | Internal team notification |
| Enquiry form submitted | Auto-acknowledgement email |

Django fires a POST to `N8N_WEBHOOK_BASE_URL/{workflow-id}` via Celery task after each form save.

---

## Deployment (AWS EC2)

```
EC2 Instance
└── Nginx (reverse proxy, SSL termination)
    ├── → Gunicorn (Django, port 8000)
    ├── → Next.js main-site (port 3000)
    └── → Next.js academy-site (port 3001)

PostgreSQL: local (Phase 1) → AWS RDS (Phase 2+)
Redis: local (Phase 1) → ElastiCache (future)
Files: Amazon S3
SSL: Let's Encrypt (Certbot)
```

---

## Important Notes

- **Never commit `.env` files** — use `.env.example` as template
- **Never make S3 bucket public** — all files via pre-signed URLs only
- **SEO is critical** — every page needs proper meta tags, no exceptions
- **Mobile-first** — all UI must be responsive
- n8n is used for **internal automation only** (not as a SaaS product — complies with SUL license)
- Future: IoT integration and SaaS transformation are planned — keep the architecture modular
