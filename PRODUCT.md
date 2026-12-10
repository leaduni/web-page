# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight:

- **Estudiantes de la UNI** (Universidad Nacional de Ingeniería, Lima). They arrive from social media, a friend, or an event link. Their job: understand what LEAD UNI is, decide whether it is worth their time, and then join the open community, apply to the team when the call is open, or register for an event.
- **Aliados** (companies and organizations). They evaluate whether to sponsor or partner with LEAD UNI. Their job: see reach, track record and the kind of students involved, then get in touch or download the dossier.

## Product Purpose

The website of LEAD UNI, a student organization at UNI that develops leaders through eight pillars (Liderazgo, Excelencia Académica, Desarrollo Profesional, Impacto Social, Impulso Femenino, Marketing, LEAD Academia, Desarrollo del Capítulo). It is part of the LEAD network (LEAD Perú). Success means students join and register for events, and allies reach out.

## Positioning

The UNI chapter of the LEAD network: a student-run organization at Peru's main engineering university that combines leadership, academic excellence, professional development and social impact through its eight pillars.

## Capabilities and Constraints

- Sections: Inicio, Nosotros, Pilares (one page per pillar), Eventos (upcoming and past, one page per event), Únete, Contacto, plus a page for allies. See `docs/propuesta-landing-2027.md`.
- Event registration happens on Luma; the site links out to it.
- Content will be edited by the communications team through an in-house CMS at `/cms` (not built yet). Pages must work with variable-length, editor-supplied text and images.
- Stack: Astro + Tailwind CSS v4, React only for interactive islands. Static output.
- All copy is in Spanish.
- Removed for good: GALA 2025, organigrama, Noticias, AI Recap.

## Brand Commitments

- Name: LEAD UNI. "UNI" is the part rendered in the brand gradient.
- Palette is binding: azul noche `#0A092B` (main background), morado oscuro `#1D0D47` (sections, cards), rojo LEAD `#F72F48` (primary actions, gradient start), fucsia `#C020A0` (gradient end), white text.
- Binding elements from the previous site: the curved red-to-fuchsia gradient ribbon that sweeps across the hero, and a giant uppercase heavy headline.
- Dark-first identity.
- Standing preference (chosen 2026-11-25 over bolder directions): the landing stays simple and close to the previous site's hero: centered giant "LEAD UNI", one-paragraph description, a solid red pill and an outlined pill, a "Conoce LEAD Perú" link, and the ribbon sweeping from the bottom-left up and out the top-right. Poppins is the typeface. Execute this convention at full craft rather than replacing it.

## Evidence on Hand

- The LEAD UNI logo exists (previous site had `public/logo-lead-uni.png` and `public/icono-lead.png` on branch `main`).
- Not yet available: event photos, real figures (members, events, years), testimonials, ally logos cleared for use. Do not invent numbers, quotes, people or sponsors; use clearly marked placeholders until the CMS supplies real content.

## Product Principles

1. Two doors, equally clear: "Únete" for students and "Aliados" for organizations.
2. Show the community through its activity (events and pillars), not through generic claims.
3. Everything a visitor reads may come from the CMS; layouts must survive real, uneven content.
4. Mobile first: most students arrive from a phone.
