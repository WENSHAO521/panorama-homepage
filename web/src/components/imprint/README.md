# components/imprint

Imprint-specific presentation components. Brand landing pages and their
section pages keep their own editorial composition, while sharing the
`ImprintHeader` and `ImprintFooter` shell for consistent branding, navigation,
search/language controls, legal links, and responsive behavior.

The shell consumes imprint identity data from `src/data/imprints.json` via
`src/lib/content/imprints.ts`; page-level components remain responsible for
their own accent palette, hero art, journal programme, and editorial content.

Look (2027-01): every imprint keeps its own colours (`styles/imprint-themes.css`)
and shares the pieces in `styles/imprint-site.css`. Ridgeline, Health Nexus and
Verdant Science set headings in the sans, Charter and Threnody in the serif
(`ImprintShell`). Each home page has its own layout; the four inside pages are
in `ImprintSectionPage`. `scripts/line-field.ts` draws the live ridges
(Ridgeline) and strings (Threnody).

Patterns rebuilt in plain CSS/JS, no code copied: Waves and Threads (React
Bits), Sticky Scroll Reveal, Focus Cards and Container Scroll (Aceternity UI),
Orbiting Circles and Text Reveal (Magic UI), Animated Background and Spotlight
(Motion Primitives).
