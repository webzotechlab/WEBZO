# Agent Instructions (`AGENTS.md`)

## 1. Mindset
- Make minimal, scoped edits that solve the requested task without refactoring unrelated pages or components.
- Ask the user before making structural changes (new dependencies, route removals, or layout overhauls).
- State assumptions explicitly when requirements or copy are ambiguous.

## 2. Before You Start
- Read [PROJECT.md](PROJECT.md) first for stack, architecture, folder layout, and setup commands.
- Check the **Skills** table below; if a skill matches your task, read its `SKILL.md` before writing code.

## 3. Workflow
- **Plan:** Read only the target files (page, component, data module) and list the exact files you will touch.
- **Implement:** Follow existing patterns in `src/pages/`, `src/components/`, and `src/data/`.
- **Test:** Run the production build (`npm run build`) and verify affected routes/views in a browser when possible.
- **Summarize:** Report changed file paths, build results, and any `TODO: confirm` items.

## 4. Code Rules
- Use `PascalCase.jsx` for React components (`src/pages/`, `src/components/`) and `camelCase.js` for data, hooks, slices, and utils (`src/data/`, `src/hooks/`, `src/features/`, `src/utils/`).
- Default-export route pages in `src/pages/` for `React.lazy` in `src/App.jsx`; use named exports for shared components and UI primitives (`src/components/ui/`).
- Wrap every route page in `<PageTransition>` and `<Seo />` (`src/components/common/Seo.jsx`), and place `<Route>` entries before `<Route path="*" element={<NotFound />} />` in `src/App.jsx`.
- Style with CSS theme tokens from `src/styles/index.css` (`bg-bg-main`, `bg-bg-card`, `text-text-primary`, `text-text-secondary`, `border-border-subtle`) instead of hardcoded light-only colors so `[data-theme="dark"]` and `[data-theme="light"]` both work.
- Respect `useReducedMotion()` (`framer-motion`) and `useDeviceCapabilities()` (`src/hooks/useDeviceCapabilities.js`) for animations and tilt effects.

## 5. Do / Don't
- **Do** keep static copy and structured lists in `src/data/` (`siteConfig.js`, `projects.js`, `services.js`, `process.js`, `tech.js`, `faq.js`).
- **Do** preserve `draft: true` flags and existing fields when extending `src/data/` items so shared sections (e.g., `ConceptProjectsSection.jsx`) do not break.
- **Don't** read, print, or commit `.env.local` or secrets; only reference env variable names (`VITE_FORM_ENDPOINT`).
- **Don't** edit generated `dist/` output directly; rebuild via `npm run build`.
- **Don't** delete files or remove routes without asking the user first.

## 6. Verification
Run before finishing any code change (`package.json`):
- **Production build:** `npm run build` (must exit with code `0`).
- **Local dev preview (when checking UI):** `npm run dev` or `npm run preview`.
- **Lint / automated tests:** None configured in `package.json` (`TODO: confirm` if lint/test scripts are added later).

## 7. Git
- **Deployment branch:** Pushes to `main` publish webzo.co.in through GitHub Pages via `.github/workflows/deploy.yml`.
- **Branch naming, commit format, PR expectations:** `TODO: confirm` (no commitlint, PR template, or branching guide in repo).

## 8. Needs Human Approval
Ask before:
- Adding, upgrading, or removing packages in `package.json` / `package-lock.json`.
- Modifying `.github/workflows/deploy.yml` or GitHub Pages settings.
- Deleting files, removing routes, or replacing `siteConfig.js` production credentials (`phone`, `email`, `formEndpoint`, `productionDomain`).

## 9. Communication
- Report progress briefly at phase transitions and share exact file paths with clickable links.
- Stop and report blockers immediately (e.g., missing endpoints, failing builds, or unconfigured `siteConfig` fields).
- Mark unverified behaviors or missing repo conventions as `TODO: confirm` instead of guessing.

## 10. Skills

| Name | Path | When to use |
| --- | --- | --- |
| `add-page-route` | [skills/add-page-route/SKILL.md](skills/add-page-route/SKILL.md) | Adding a new page in `src/pages/` and registering its lazy route in `src/App.jsx` |

When you create or change a skill, update the Skills table in this file.
