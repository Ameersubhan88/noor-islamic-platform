# Noor — Islamic Knowledge & Guidance

Responsive Next.js homepage starter for a multilingual Islamic learning platform.

## Stack
- Next.js App Router + React + TypeScript
- Custom responsive CSS design system
- Lucide icons
- Planned: Supabase (content/auth), CMS, admin dashboard, 3D experiences and video delivery

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current homepage sections
- Cinematic emerald-and-gold hero
- Introduction to Noor
- Quran, daily worship and Islamic history cards
- Umrah and Hajj guide cards
- Ramadan feature section
- Interactive 3D and cinematic video experience previews
- Twelve Hijri month directory
- Daily worship call-to-action
- Footer navigation

## Architecture roadmap

```text
src/
  app/
    page.tsx                 # Homepage
    umrah/                   # Umrah learning routes (planned)
    hajj/                    # Hajj learning routes (planned)
    ramadan/                 # Ramadan hub and subpages (planned)
    islamic-months/[month]/   # Month detail pages (planned)
    quran/                   # Quran and tafsir (planned)
    hadith/                  # Hadith library (planned)
    duas/                    # Dua library (planned)
    salah/                   # Prayer and worship guides (planned)
    admin/                   # Protected content dashboard (planned)
  components/                # Shared UI components
  lib/                       # Data, locale, auth and CMS utilities (planned)
public/
  images/
  videos/
  audio/
```

## Multilingual implementation plan
- English: left-to-right default.
- Urdu and Arabic: right-to-left page direction and locale-aware typography.
- Translation dictionaries and CMS-managed localized content will be added before publishing translated religious material.
- Current language selector is a visual UI prototype; locale routing is not wired yet.

## Admin dashboard plan
A protected `/admin` area will manage pages, article drafts, references, media, translations, Ramadan scenes, and publishing status. Authentication and role-based permissions must be connected before the dashboard is exposed.

## Content integrity
Religious content must be reviewed against cited primary sources and, where appropriate, reviewed by qualified scholars before publication. This starter contains interface copy, not religious rulings or verified religious articles.

## 3D and video plan
- Interactive 3D: React Three Fiber / Three.js for lightweight web scenes.
- Cinematic sequences: authored in Blender or Unreal Engine and delivered as optimized video.
- Provide a reduced-motion and low-bandwidth fallback for mobile users.
