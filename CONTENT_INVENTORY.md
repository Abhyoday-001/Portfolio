# Portfolio content inventory

Baseline: current `main` at `203e630` (before the UI redesign). This document records the content and destinations to retain. `src/data.ts` holds the full descriptions, tags, and dates for the repeatable items below; those strings are the source of truth.

## Current page order and navigation

1. Home (`#home`): Abhyoday Kumar and the cinematic hero.
2. About Me (`#whatido`): profile photo, biography, resume download.
3. Skill Matrix (`#skills`): AI/ML, Web, and Tools tabs.
4. Projects (`#projects`): Full Stack Development and AI/ML tabs.
5. Dual-Core Achievement Matrix (`#awards`): certificates and achievements.
6. Timeline (`#experience`): experience entries.
7. Let's Connect (`#contact`): profiles and contact form.
8. Footer: copyright, LinkedIn, GitHub, email.

The current navbar uses `#about`, but the rendered About wrapper is `#whatido`; the redesign should make the About link reach the existing section. `#skills`, `#projects`, `#awards`, `#experience`, and `#contact` already match.

## Hero and About copy

- Name: **Abhyoday Kumar** (the hero currently displays it in uppercase).
- Hero role labels: “Creative Developer”, “Full Stack Engineer”, “AI Builder”.
- Existing hero intro: “Building Digital Experiences That Feel Effortless.” Supporting line: “I design and develop fast, interactive and scalable digital products that blend creativity with engineering.”
- Further hero overlay copy: “AI/ML Engineering.”, “Full Stack Development.”, “Cloud & Infrastructure.”, “Creating premium digital experiences through scalable, modern technologies.”, “Welcome to my Portfolio.”
- The unused older `src/components/Hero.tsx` has a different intro: “Computer Science student at Jain University (2024–2028) with a strong background in Full Stack Web Development and Backend APIs. Currently pivoting focus toward Machine Learning and Generative AI, with experience in building real-time applications and AI-driven solutions.” It is not rendered by `src/App.tsx`.
- About biography: “Computer Science undergraduate (CGPA 9.025) at Jain University with demonstrated experience in full stack web development and artificial intelligence. Proficient in building scalable, production-ready applications using React.js, Node.js, Python, and MongoDB. Hands-on experience developing AI-powered solutions leveraging Generative AI, Large Language Models (LLMs), RAG pipelines, and NLP across Healthcare, LegalTech, FinTech, and GovTech domains. Internship experience in mobile application development and software quality assurance.”
- About assets and action: `/pfp.jpeg` and “Download Resume” → `/Ak.pdf`.

## Skills

Keep each skill's exact category, level, and description from `src/data.ts`.

| AI/ML | Web | Tools |
| --- | --- | --- |
| Python (95) | React.js (92) | Firebase (88) |
| Gen AI (92) | Next.js (90) | MongoDB (82) |
| LLMs/RAG (88) | Node.js (85) | Git (92) |
| LangChain (85) | Flask (85) | GitHub (90) |
| Numpy (90) | REST APIs (90) | |
| Scikit-learn (88) | | |

## Projects

Keep the full title, category, description, image, technology tags, timeline, and destinations for all 11 entries in `src/data.ts`, in their current order. The current UI groups them under Full Stack Development and AI/ML.

| Project | Timeline | GitHub | Live link |
| --- | --- | --- | --- |
| FixFox – Autonomous Healing Platform | Mar 2026 – Present | https://github.com/Abhyoday-001/FixFox | none |
| Legalyze | 2025 – Present | https://github.com/Abhyoday-001/Legalyze | https://legalyze-1.onrender.com/ |
| Yojna AI | 2026 – Present | none | none |
| AI Fashion Assistant Bot | 2026 – Present | https://github.com/Abhyoday-001/DareX-AI | none |
| Flood Detector | Jan 2025 – Feb 2025 | none | none |
| EduVerse – Rural Education Platform | Mar 2024 – Apr 2025 | none | none |
| TAPnex Mobile Application | 2025 – Present | none | none |
| Startup Idea Validator | Mar 2026 – Present | none | none |
| Gullak – Financial Education Platform | 2025 – Present | https://github.com/Abhyoday-001/SIH | none |
| AAROGYA AI | 2025 – Present | https://github.com/Abhyoday-001/AarogyaAI | none |
| KAAMmitra - Your Work Friend | 2025 – Present | none | none |

`#` is the data placeholder for unavailable project links; the current card UI hides these actions. Preserve that behavior. Four projects use local images (`FixFox.png`, `Legal.jpeg`, `Gullak.png`, `Aarogya.png`) and the remaining entries use their existing Pexels image URLs.

## Certificates and achievements

Keep the exact titles, issuers, dates where present, and order from `src/data.ts`.

| Certificates | Achievements |
| --- | --- |
| Tata - GenAI Powered Data Analytics Job Simulation — Forage / Tata (Oct 2025) | Winner – TagX — Jain University |
| Fundamentals of Cloud Computing — LearnQuest (Aug 2025) | Reached Level 3 — IIIT Lucknow Hackathon |
| Engineering & Technology Job Simulation — Deloitte (Forage) | 3rd position – Decryptx — Jain University |
| Software Engineering Job Simulation — J.P. Morgan Chase & Co. (Forage) | 2nd position – Cheat Better — Jain University |
| Generative AI: Transforming Your Organization — Google Cloud via Coursera | 2nd level – Google Agentic AI hackathon — Google |
| | Top 50 Finalist — BJS IT Hackathon |
| | Secured 18th position — Tutedude Web Dev Hackathon (PAN India) |

All certificate `link` values are currently `#`; do not invent destinations. `src/data.ts` also defines `stats` (CGPA 9.025, Projects value 3 / target 10, Certifications 5), but the current page does not render them. Do not add a stats section from the reference.

## Experience timeline

Keep the exact descriptions and technology tags in `src/data.ts`.

1. Gen AI Engineer Intern — Dstarix techno pvt ltd — Present | India
2. Software Test Engineer Intern — Wizzybox Private Limited — June 2026 – Present | India
3. Google Gemini Student Ambassador — Google Gemini — May 2026 – Present | India
4. Tech Member — The Cognito Club — Jan 2026 – Present | India
5. Mobile Application Developer Intern — TAPnex — 2025 – Dec 2025 | India
6. Campus Ambassador — E-Cell, IIT Bombay — 2024 – Dec 2025 | Remote

## Contact and global links

- LinkedIn: https://www.linkedin.com/in/abhyoday-kumar-6aa715319/
- GitHub profile: https://github.com/Abhyoday-001
- Email: mailto:abhyodaysingh993@gmail.com
- Resume: `/Ak.pdf`
- Contact form: existing Formspree endpoint `https://formspree.io/f/meernyra`; fields `name` and `email` (required), `systemId`, `number`, and `purpose`; preserve submission and status feedback.
- Footer copyright: “ABHYODAY_KUMAR. All rights reserved.” with the current year.

## Media and animation disposition for the redesign

- The active hero is `src/components/Hero/index.tsx`: a 600vh scroll scene using **151 WebP frames** in `public/ani/` (about 18 MB) and animated text overlays. The loading screen was removed in the latest commit. Plan: use the requested portrait hero for immediate first paint and remove the 151-frame sequence from the home page; keep the existing files in the repository for now. Preserve its factual hero copy in the new home composition rather than relying on the sequence to reveal it.
- The older `src/components/Hero.tsx` is unused and references `/leo.mp4`; `/hiro.mp4` also exists but is not referenced by the active page. Plan: keep both video assets in the repository, off the redesigned page. This avoids autoplay/download weight and does not invent a video section.
- The About lanyard/card animation, liquid text, hologram/tilt skills, cylindrical project carousel, awards honeycomb, timeline motion, cursor, and perspective grid are current UI effects. Plan: replace their visual behavior with the requested restrained reveals, portrait parallax, and button hover, while keeping their content and interactions accessible. The Motion toggle and `prefers-reduced-motion` will disable decorative movement.
- Requested `public/images/hero-portrait.png` **does not exist**. The repo has `/pfp.jpeg` (79 KB). Proposed implementation after approval: derive the portrait treatment from that existing photo and save it at the requested path; if a different portrait is intended, the image must be supplied before implementation.

## Planned visual direction

Use the attached screenshot and reference for layout and visual treatment only: near-black `#030303`, off-white, one orange accent, faint vertical grid, glass navbar, large upright/italic serif name around a monochrome portrait, DM Sans body and spaced mono labels. Apply numbered labels, serif headings, space, and thin dividers to the existing sections in the order above. Build a separate mobile composition and respect keyboard and reduced-motion settings.
