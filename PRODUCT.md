# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

High-net-worth vehicle enthusiasts, collectors, and performance automotive and superbike buyers seeking curated exotic machinery; showroom sales team receiving qualified buyer inquiries.

## Product Purpose

Showcase curated high-performance and luxury automobiles and motorcycles through an editorial experience, driving qualified buyer inquiries via direct WhatsApp links and an integrated inquiry form.

## Positioning

Swiss Editorial Automotive meets Liquid Glassmorphism: high-contrast obsidian dark and off-white aesthetics, precision typography, layered glass surfaces, and subtle WebGL ambient lighting, distinct from standard transactional dealer inventory portals.

## Operating Context

Responsive web application optimized for fluid desktop and mobile browsing; features Lenis smooth scrolling, Embla horizontal catalog slider, editorial news grid, and direct inquiry dispatch.

## Capabilities and Constraints

- Phase 1 Scope: Landing page featuring sticky liquid glass navigation, full-viewport hero with ambient WebGL lighting, featured catalog slider (up to 10 curated units), 3-column editorial news grid, and 2-column contact section with inquiry form.
- Architecture: Next.js 15 App Router with strict leaf-client component boundaries (`"use client"` on interactive leaves only).
- Tech Stack: TypeScript strict mode, Tailwind CSS v4, Lucide React icons, Framer Motion, Lenis, Embla Carousel, Three.js / React Three Fiber (`pointer-events-none` ambient layer only), React Hook Form, Zod validation, Resend email dispatch handler.
- Data Layer: Typed mock data in `src/data/mockData.ts` matching future Supabase database schema.

## Brand Commitments

- Visual System: Pinned aesthetic defined in `docs/DESIGN.md` combining Swiss Editorial Automotive with Liquid Glassmorphism.
- Color Tokens: Obsidian Dark (`#0A0A0C`), Editorial Off-White (`#F4F4F2`), Pure Surface White (`#FFFFFF`), Charcoal Ink (`#111113`), Muted Slate (`#6E6E73`), Performance Crimson (`#E11D2A`), Liquid Glass overlays and specular border rims.
- Typography: Plus Jakarta Sans (display/headings), Inter (body/UI), JetBrains Mono (technical specs/numbers).

## Evidence on Hand

- `docs/PRD.md`: Full functional specification, section requirements, and inquiry flow.
- `docs/DESIGN.md`: Visual tokens, glass styling rules, motion curves (`[0.22, 1, 0.36, 1]`), and typography hierarchy.
- `docs/TECHSTACK.md`: Permitted library ecosystem and architectural constraints.
- `src/data/mockData.ts`: Production-structured mock data for catalog items and automotive news.

## Product Principles

1. Editorial Authority: Treat automotive machinery as curated exhibits with strong typographic hierarchy, asymmetrical editorial pacing, and bold visual contrast.
2. Tactile Glass Craft: Deliver physical depth through layered glass cards, specular highlights, and organic hover responses without cluttering content.
3. Frictionless Inquiries: Keep conversion paths immediate, pairing unit specifications directly with WhatsApp and structured email contact channels.
4. Architectural Restraint: Keep client component bundles lean, maintain strict separation of mock data layers, and adhere to permitted dependencies.

## Accessibility & Inclusion

- Semantic landmarks (`header`, `main`, `section`, `footer`) and clear heading hierarchy.
- Minimum WCAG 2.2 AA contrast ratios for body text across both Obsidian Dark and Editorial Off-White backgrounds.
- Full keyboard and screen-reader accessibility for catalog carousel navigation and inquiry form controls.
- Motion safety: Respect `prefers-reduced-motion` settings across transitions and WebGL ambient canvas.
