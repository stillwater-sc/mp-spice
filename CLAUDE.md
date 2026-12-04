# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working in this repository.

## Project Overview

mp-spice is the **integration layer** for mixed-precision SPICE modernization.
It composes two header-only sister libraries:

- [MTL5](https://github.com/stillwater-sc/mtl5) — C++20 linear algebra (sparse
  direct solvers, including native KLU).
- [Universal](https://github.com/stillwater-sc/universal) — parameterized number
  systems (`cfloat`, `posit`, ...).

**Architectural rule:** MTL5 is the general linear-algebra layer and MUST NOT
depend on Universal. All MTL5 + Universal coupling lives here in mp-spice.

## Build Commands

```bash
# Dependencies are pulled automatically via FetchContent.
cmake -B build -DCMAKE_BUILD_TYPE=Release -Wno-dev
cmake --build build -j
ctest --test-dir build --output-on-failure

# Use local sister checkouts instead of fetching from GitHub:
cmake -B build -DFETCHCONTENT_SOURCE_DIR_MTL5=../mtl5 \
               -DFETCHCONTENT_SOURCE_DIR_UNIVERSAL=../universal

# Enable the cfloat/posit KLU paths (see roadmap: needs the MTL5 ADL-abs fix):
cmake -B build -DMPSPICE_MIXED_PRECISION_KLU=ON
```

## Architecture

- Header-only composition under `include/sw/mp_spice/`. Namespace: `sw::mp_spice`.
- CMake: INTERFACE library `sw::mp_spice` linking MTL5 + Universal. Options:
  `MPSPICE_BUILD_APPLICATIONS`, `MPSPICE_BUILD_TESTS`, `MPSPICE_MIXED_PRECISION_KLU`.
- `applications/` — demonstration programs (each its own CMakeLists).
- `tests/` — lightweight self-checking executables (no external framework);
  register with `mpspice_add_test`.
- `scripts/fetch_matrices.sh` — downloads SuiteSparse matrices into `data/`
  (git-ignored; never commit matrices).
- `docs/roadmap.md` — milestones and known integration work.

## Documentation Site Architecture

The docs site (`docs-site/`) is an Astro/Starlight site deployed to GitHub Pages
at https://stillwater-sc.github.io/mp-spice/ by `.github/workflows/docs.yml`.

**CRITICAL RULE: `docs-site/src/content/docs/` is 100% GENERATED — NEVER write or edit files there.**

All documentation content lives in `docs/`:

- `docs/site/` — Starlight-specific MDX pages (the splash landing page `index.mdx`)
- `docs/getting-started/` — Installation, quick start
- `docs/mixed-precision-klu-study.md` — the native-KLU precision study (site: `studies/mixed-precision-klu/`)
- `docs/roadmap.md` — milestones (site: `roadmap/milestones/`)
- `docs/img/` — Images, if any (copied to `docs-site/public/img/`)

The build pipeline (`npm run build` in `docs-site/`):
1. `sync-content.mjs` wipes `src/content/docs/` and `public/img/` (the tracked `public/favicon.svg` stays)
2. Copies `docs/site/*.mdx` verbatim (already have frontmatter; an `editUrl` is added if missing)
3. Transforms `docs/**/*.md` → adds YAML frontmatter from the H1 and an `editUrl`, rewrites `.md` links and `../img/` paths
4. Copies `docs/img/` → `public/img/`
5. Astro builds the static site from the generated content

To add a new doc page:
1. Write the `.md` file in `docs/<category>/` (pure markdown, H1 heading, no frontmatter needed)
2. Add the mapping to `FILE_MAP` in `docs-site/sync-content.mjs`
3. If it's a new sidebar section (or the Studies/Roadmap groups, which list their pages explicitly), add it to `sidebar` in `docs-site/astro.config.mjs`

Link between pages with relative `.md` paths (e.g. `[roadmap](roadmap.md)`) so the
links work on GitHub too; the sync rewrites them to site URLs.

```bash
# Preview locally
cd docs-site && npm install && npm run dev
```

## Conventions

- C++20, header-only. Match the sister repos (mtl5, mixed-precision-dsp) for
  style and CMake structure.
- Conventional Commits. Feature branches + PRs to `main`; CI must pass.
- Never commit downloaded matrices or build artifacts.
