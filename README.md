# Janakiram Systems

BUILD A PREMIUM PERSONAL PORTFOLIO — SOFTWARE ENGINEER

IDENTITY
Name: JANAKIRAM
Title: Software Engineer
Location: Chennai, India
Status: Open to meaningful opportunities (shown subtly, not prominently)

POSITIONING
Core message the whole site should prove: "This is an engineer who understands
both user-facing applications and the systems behind them."

Hero headline: "Engineering ideas into scalable digital systems."
Hero subtitle: "Building resilient digital systems, scalable applications, and
experiences that move at the speed of ideas."
Supporting line: "I build modern web applications and resilient backend systems
with Angular, TypeScript, Node.js, and AWS."

VISUAL DIRECTION (creative brief, not a spec — take ownership of the execution)
Futuristic, premium, cinematic, minimal, confident. Reference quality bar:
Linear, Vercel, Stripe, Raycast, Framer, Awwwards-tier portfolios. Should feel
expensive and intentional, never templated, never gaming-aesthetic. Must stay
professional enough for a recruiter or engineering manager to take seriously.
Pick your own palette, type system, and 3D concept — don't default to the
most obvious "dark SaaS" look unless you can make it genuinely distinctive.

TECH STACK
React, TypeScript, Tailwind CSS, Framer Motion, Three.js / React Three Fiber
for the 3D hero object, GSAP for advanced timeline animation where useful,
Lenis (or equivalent) for smooth scrolling, Lucide for icons. Modular
architecture: experience, projects, skills, and education live in structured
data files, not hardcoded in components, so content can be updated without
touching layout code.

MUST-HAVE INTERACTIONS (apply with restraint — not everything animates at once)
- Cinematic loading screen (~1–2s): name → title → a minimal progress sequence
  → smooth fade/scale/blur transition into the hero. Not annoying, not looped.
- Custom cursor: small circle by default, expands on interactive elements,
  shows a contextual label ("EXPLORE") on project cards, subtle magnetic pull
  near links. Auto-disabled on touch devices.
- 3D hero object: an abstract transparent form suggesting code/network
  structure (not a generic "developer at desk" illustration), slow auto-rotate,
  subtle parallax response to cursor movement.
- Scroll-triggered reveals (fade/blur-to-sharp/stagger) as sections enter view,
  kept subtle and fast — avoid animating every element simultaneously.
- Animated counters for the metrics section, triggered on viewport entry.
- Full support for prefers-reduced-motion, keyboard navigation, ARIA labels,
  and readable contrast — accessibility is not optional for the visual effects.

CAREER NARRATIVE (a genuine differentiator — make this a real storytelling beat,
not just a timeline)
Mechanical Engineering → Quality Control → Maintenance/Industrial →
Customer Operations → Frontend Development → Enterprise Software →
Cloud & Distributed Systems.
Framing line: "Different beginnings. One engineering mindset." Use ONE strong
visual treatment for this (not a separate vertical AND horizontal timeline —
pick the stronger of the two and commit to it).

SECTIONS (in order — consolidated, no section should repeat another's content)

1. Hero — headline, subtitle, 3D object, "View My Work" / "Download Resume"
   buttons, "Let's Connect →" link, subtle availability indicator.

2. About — short editorial paragraph on what the person does and the kind of
   problems they focus on (frontend engineering, cloud architecture, API
   integration, async processing, enterprise systems).

3. Career Journey — the pivot narrative above, as one visually strong section.

4. How I Think — 4 engineering principles, shown as cards animated on scroll:
   - Build for scale: design for growth in usage, not just today's load.
   - Failure is a state: handle partial failures deliberately, don't let them
     become unexpected behavior.
   - Measure, then optimize: use logs, metrics, and tests, not guesswork.
   - Simplicity wins: complex systems should still feel simple to the user.

5. Technology — ONE interactive treatment of skills, not several. Recommended:
   a connected node graph centered on "Software Engineering," branching into
   Frontend / Cloud & Backend / Architecture / Testing / Security / Tools,
   where hovering a node highlights its connections. List of actual
   technologies: Angular, React, TypeScript, JavaScript, HTML5, CSS3, SCSS,
   Tailwind CSS, Figma, Node.js, Express.js, REST APIs, Strapi, AWS Lambda,
   API Gateway, DynamoDB, S3, EventBridge, CloudWatch, AWS CDK,
   CloudFormation, Keycloak, Cookiebot, Google Tag Manager, Google Analytics,
   Jest, Git, GitLab, GitHub, GitHub Copilot, Agile/Scrum.

6. Selected Work — case studies, each as an immersive card covering problem,
   approach, architecture, and impact. Use only the real projects and facts
   below; do not invent additional metrics or features.

   a. Replacement Product Platform (EBM-Papst)
      Enterprise application used globally by Marketing to find suitable
      replacement products from existing product data. [If confirmed: the
      airflow/pressure/installation-space prefiltering, FEI-compliance
      filtering, and energy-based ranking logic belongs here.]
      Tech: Angular, TypeScript, AWS, REST APIs.

   b. Multi-Product Calculation Engine (EBM-Papst)
      Redesigned a high-volume calculation workflow using two-level batching
      across Angular and AWS Lambda to control API concurrency and reduce
      burst load. Show a simple before/after: one request → one calculation
      → repeated calls, versus product batch → controlled Lambda batches →
      concurrent calculations → ordered results. Includes partial-failure
      handling (successful calculations continue when individual Lambda
      invocations fail) and explicit HTTP 503 handling so a full outage is
      never reported as a valid "no result" response.

   c. Async PDF Export Platform (EBM-Papst) — the flagship case study
      "From timeout-prone downloads to resumable export jobs." Built with
      Angular, TypeScript, AWS Lambda, DynamoDB, S3, API Gateway, AWS CDK.
      Architecture: Angular → API Gateway → DynamoDB job record → Lambda →
      S3 → pre-signed download link. Job lifecycle: queued → processing →
      waiting → processing → completed (or failed/cancelled). Engineering
      highlights: increased export capacity from 100 to 300 product rows;
      made long-running exports resumable across Lambda executions; capped
      concurrency at 3 simultaneous exports; detected duplicate requests and
      reused previously generated PDFs; continued long-running exports
      securely using fresh user tokens (auth tokens never persisted in
      DynamoDB or S3); added background recovery across page reloads and
      sessions; automatic cleanup via DynamoDB TTL and S3 lifecycle rules.

   d. Asset Management Platform (EBM-Papst)
      Moved employee asset tracking online, reducing manual operational work
      by about 80%. Tech: Angular, TypeScript, REST APIs, AWS.

   e. Enterprise Banking Platform (Intellect Design Arena)
      Built and enhanced Angular features for an enterprise web banking
      application used by Emirates National Bank. Owned the Change Request
      lifecycle end-to-end: requirement analysis, development, testing,
      approval, integration — with cross-team stakeholder collaboration and
      technical troubleshooting support.

   f. Payment Operations Platform (Surfboard Payments)
      Built and maintained an internal payment operations dashboard
      supporting payment workflows and KYC automation. Measurable impact:
      45% less manual processing time, 30% better data accuracy, 50% smaller
      API payloads, 20% better API performance. Use animated counters here.

7. Engineering Impact — a dedicated metrics section with large animated
   numbers, using only these real figures: 80% manual work reduced; 45% less
   manual processing time; 30% better data accuracy; 50% smaller API
   payloads; 20% better API performance; 100 → 300 export capacity; 3 max
   concurrent export jobs. Do not add numbers beyond this list.

8. Systems Lab (optional, only if it stays lightweight) — one interactive
   section letting a visitor click through a handful of the engineering
   concepts behind the work above (batching, concurrency control, async job
   processing, failure isolation), each showing a small animated flow
   diagram. If this duplicates the architecture visuals already shown in
   Selected Work, cut it rather than repeat yourself.

9. Experience Timeline — chronological roles with expandable detail:
   - Software Engineer, EBM-Papst India Pvt. Ltd., 10/2024–Present, Chennai
   - Software Consultant, Intellect Design Arena Ltd., 01/2024–10/2024, Chennai
   - Frontend Developer, Surfboard Payments Pvt. Ltd., 03/2022–01/2024, Chennai
   - Process Associate, Amazon Development Center, 06/2019–03/2022, Coimbatore
   - Maintenance Technician, Indian Products Pvt. Ltd., 07/2017–04/2019, Coimbatore
   - Quality Control, Gestamp Automotive Pvt. Ltd., 10/2016–07/2017, Chennai
   Education: Bachelor's degree, Mechanical Engineering, Coimbatore Institute
   of Engineering and Technology, 2012–2016. Keep this understated — connect
   it to the career-pivot narrative rather than treating it as a credential
   headline.
   Languages: Tamil (Native), English (Proficient).

10. Closing Statement — a short, cinematic line-by-line statement: "I don't
    just build features. I build systems that keep working." Followed by a
    brief personal note on curiosity and continuous learning.

11. Contact — "Have an interesting problem? Let's build something
    meaningful." Buttons: Get in Touch, LinkedIn, GitHub, Download Resume
    (wired so the PDF file can be swapped later without code changes).

FOOTER
Name, title, location, copyright, nav links (Home / Work / Experience /
Skills / About / Contact).

PERFORMANCE & RESPONSIVENESS
Lazy-load the 3D scene and below-the-fold sections, use Intersection Observer
for reveals, compress assets, avoid unnecessary re-renders. Tablet keeps
animations but reduces complexity. Mobile is redesigned for touch, not just
shrunk — disable the custom cursor and any expensive 3D effects if needed for
performance.

ACCURACY CONSTRAINT
Every number, claim, and project detail must come from the facts listed
above. Do not invent metrics, features, clients, or outcomes.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e856cb26-9e7c-445e-bb72-a8a08b721fb9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Customising the site

**Profile photo.** The photo is configured in one place: [`src/data/profile.ts`](src/data/profile.ts) (`profile.photo`). The current image is a placeholder at `public/images/profile-placeholder.svg`. To replace it, add your photo to `public/images/` (portrait, 4:5 ratio, about 800 × 1000 px, WebP or JPG, ideally under 150 KB), then change `src`, `alt`, `width`, and `height` in `profile.photo`. The frame crops to 4:5 with `object-fit: cover` and never stretches the image; use `objectPosition` to choose which part stays visible.

**Contact and resume links.** `public/portfolio-config.json` (email, LinkedIn, GitHub, resume).

**Copy.** Projects, experience, skills, and education live in `src/data/`.

**Themes.** Light and dark colours are CSS variables in `src/styles.css` (`:root` for light, `.dark` for dark). The 3D scene reads the `--scene-*` variables. The choice is saved in `localStorage` under `theme`; an inline script in `src/routes/__root.tsx` applies it before first paint.

**Motion.** Parallax is driven by `src/lib/scroll-effects.ts` through the `<Parallax>` component. It is disabled below 900 px and for `prefers-reduced-motion`. The 3D hero (`HeroScene.tsx`) only loads on wide, fine-pointer devices that support WebGL; everywhere else the static illustration in `HeroVisual.tsx` is used.
