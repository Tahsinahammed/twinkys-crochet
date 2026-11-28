<!-- GSD:project-start source:PROJECT.md -->

## Project

**Twinkys Crochet Website**

A premium, fully responsive brand website for **Twinkys Crochet**, an independent handmade crochet business. It functions as a digital handmade boutique: visitors discover the brand, browse an interactive catalog of handmade creations, read the story behind the work, and start a direct conversation with the maker through WhatsApp or Instagram. It is not an online store with checkout.

The site reinterprets the warm vintage-boutique visual language of the supplied Keith Homemade Cakes reference screenshot (cream/ivory backgrounds, chocolate-brown type, muted red accents, handwritten script, dotted borders, dark walnut storytelling section) into a modern, editorial, mobile-first experience.

**Core Value:** A visitor can find a handmade crochet piece they love and immediately start a personal conversation with the maker about it — on any device — without ever encountering a cart or checkout.

### Constraints

- **Business**: No ecommerce infrastructure of any kind.
- **Content**: All sample products, testimonials and gallery items must be clearly labeled as samples until real content is supplied.
- **Visual**: Follow the exact color palette, typography pairing and brand feel from the brief; avoid gradients, neon, glassmorphism and generic corporate styling.
- **Motion**: Soft, organic, premium; respect `prefers-reduced-motion`; prefer transform/opacity; no distracting repeated scroll triggers.
- **Technical**: Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide React; centralized typed content data; no backend.
- **Responsive**: Must work at 320px through 1440px+, with mobile as the priority.

<!-- GSD:project-end -->

<!-- GSD:stack-start source:STACK.md -->

## Technology Stack

Technology stack not yet documented. Will populate after codebase mapping or first phase.
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-fast` for a trivial task inline, with no subagents and no PLAN.md
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
