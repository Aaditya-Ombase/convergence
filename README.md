# Convergence

A complete, responsive editorial website for the student platform. Built as a separate project so the existing workspace application stays intact.

## Run

```sh
npm install
npm run dev
```

Local preview: http://localhost:3011

```sh
npm run build
```

The production website exports to `out/`. It can be deployed to Vercel from this directory using the Next.js preset, or served by a static host. No secrets or environment variables are needed for this website.

## Pages and interactions

- Home: full narrative, original student workshop illustration, bounded draggable labels, cursor-reactive image, path panels, resources, mentorship overview, and contact link.
- Our story: the student experience behind Convergence.
- Our goal: principles and an honest now/next/later roadmap.
- Programs: all six paths, starter project prompts, and filterable links to independent academic resources.
- Mentorship: intended experience, proposed review process, and expandable FAQs.
- Contact: accessible form that opens a prefilled email draft to aadityaombase49@gmail.com. Visitors review and send using their own email app. A direct email link is also provided. No mail service or server-side form submission is configured.
- Shared light/dark preference, mobile navigation, keyboard support, reduced-motion support, opening animation, hover details, and scroll reveals.

The platform itself is the next phase: accounts, mentor applications, verification, direct messages, public channels, live matching, database connections, original courses, and collaborative projects are not implemented by this marketing website. The copy marks these as planned. External universities and research resources are not claimed as partners.

## Design and assets

- Main fonts: the user's local Clash Display Bold and Satoshi (regular, bold, italic), self-hosted in `public/fonts/`.
- Palette: warm paper, dark forest, orange, buttery yellow, pink, and periwinkle.
- React/Next.js, Tailwind CSS, GSAP, and Lucide icons. Custom CSS provides the editorial styling.
- Original built-in image-generation output: `public/images/students-workshop.png`.
- Full image prompt and generation notes: `ASSET-NOTES.md`.

## Resource sources

Checked September 23, 2026:

- https://ocw.mit.edu/
- https://arxiv.org/
- https://pubmed.ncbi.nlm.nih.gov/
- https://www.nsf.gov/funding/initiatives/reu/students

These are external links, not an automatically updated feed. Eligibility and availability must be checked with each provider. NSF REU is presented as an undergraduate opportunity, not a high-school program.

## Verification

- Production build and TypeScript validation passed on September 23, 2026. All six pages exported successfully.
- Browser checked at desktop (1440 × 1000) and mobile (390 × 844) sizes. Final mobile document width does not exceed the viewport.
- Verified dark-mode switching and persistence between pages, mobile navigation, path expansion, Design resource filtering, keyboard movement, pointer dragging, and label reset.
- Contact page renders the correct `mailto:aadityaombase49@gmail.com` destination. No email was sent during testing.
- The finished static preview runs with `npm start`. Vercel publication has not been performed.
