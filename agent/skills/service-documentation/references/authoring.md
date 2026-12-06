# Authoring a local documentation site

## Choose the workspace

Inspect the project's existing docs and publishing configuration first. Retain an existing site unless its owner approves a migration. This template is a separate example of the documentation workflow, not service documentation.

For a new site, default to the project's `docs-site/` directory unless the repository establishes a different layout. Confirm that the destination does not overwrite existing work or follow an unexpected symlink. Start from `templates/zensical.toml`, keep `docs/stylesheets/docs.css`, and replace the example site name, description and navigation with the project's actual content. Set the theme language and toggle labels to match the site. Put the reviewed `requirements.lock` beside `zensical.toml`. The example Markdown pages are a guide, not production content or required navigation.

The resulting workspace is:

```text
docs-site/
  zensical.toml
  requirements.lock
  preview.sh
  docs/
    index.md
    stylesheets/
      docs.css
```

Do not replace an existing project lock or environment. Use the project's ignore convention for `docs-site/.venv/`, `docs-site/site/`, and local build caches. Keep editable documentation sources under review. Only add media that exists and has been reviewed.

## Install and preview locally

Installation needs separate approval. Zensical 0.0.71 requires Python 3.11 or newer, but this workflow's reviewed lock targets CPython 3.14 on Linux x86_64 only. The optional workflow uses Python 3.14 on `ubuntu-latest`. Other Python versions or platforms require an explicit lock refresh and review, not removal of hashes.

From `docs-site/`, after installation approval:

```sh
python3.14 -m venv .venv
.venv/bin/python -m pip install --disable-pip-version-check --require-hashes --only-binary=:all: -r requirements.lock
```

Do not upgrade dependencies, remove hash checking, or fall back to source builds when a wheel is unavailable. Report the unsupported environment and review the lock separately.

When a local build is authorized, run from the same directory:

```sh
.venv/bin/zensical build
```

For an authorized local preview:

```sh
.venv/bin/zensical serve --dev-addr 127.0.0.1:8000
```

Open `http://127.0.0.1:8000/` in the existing browser. Stop the preview when finished. The preview server is not a production server. A build produces `site/`; it does not publish anything.

### Docker preview

From `docs-site/`, run `sh preview.sh` on a trusted local Docker engine. First use may pull the pinned [official Python image](https://hub.docker.com/_/library/python) and install the hash-locked wheels inside the disposable Linux amd64 container. Obtain the same dependency-install approval as for the virtual environment before running it as an agent. The host needs Docker, not a local Python environment. Keep the script beside the TOML and lock; it is intended for the template's `docs_dir = "docs"` layout.

Open `http://127.0.0.1:8000/` after Zensical reports readiness. Source mounts are read-only; generated output, dependencies and build state stay in the container. `Ctrl+C` stops the preview. Use an up-to-date local engine; do not run the script against a remote Docker context or use the preview as a production server.

## Paths at the root and under a repository

For new sites keep `docs_dir = "docs"`, `site_dir = "site"`, and `use_directory_urls = false` unless there is a project-specific reason to change them. Preserve an existing site's stable paths. With this template's layout, top-level Markdown pages become sibling `.html` files.

- Link Markdown pages by their source paths, such as `media.md`.
- Link assets with relative paths, such as `assets/system.html`, not `/assets/system.html`.
- Raw HTML paths resolve from the generated page. A nested page needs the corresponding `../` path.
- Keep related adapter output files together, including the static composition referenced by video playback HTML.
- Keep adapter-generated Markdown link fragments outside `docs/`. With `use_directory_urls = false`, `assets/system.md` renders to `assets/system.html` and can overwrite the actual interactive HTML; the same applies to video playback fragments. Paste links into the owning documentation page instead.

The local template omits `site_url`. Before publication, set it inside `[project]` to the actual canonical URL, including any repository prefix and a trailing slash. For example, a project site uses `https://OWNER.github.io/REPOSITORY/`; an account root site uses `https://OWNER.github.io/`. These are illustrative values, not destinations to use unchanged. A custom domain may use a different path.

The site URL does not repair absolute paths inside authored HTML. During authorized verification, serve the generated site at the intended path prefix and inspect page navigation, image and video requests, iframe loads, and direct links. Keep instant navigation disabled unless embedded script initialization has been checked across page transitions.

## Reader experience

- Start with task links and a concise orientation, not a marketing hero. Use a short card grid only if it helps readers choose among distinct destinations. Keep instructions in readable paragraphs and ordered steps; use descriptive headings and link labels.
- Keep built-in search, stable heading links, code copy, footer navigation and following the table of contents. Use titled Kotlin, shell or HTTP snippets as appropriate; show expected results separately from commands users can copy.
- The pinned runtime already provides admonitions, collapsible details, content tabs, code highlighting and Mermaid fences. Use admonitions for actionable warnings, details for optional context and tabs for genuinely equivalent alternatives. Keep prerequisites and safety warnings visible; do not hide them in a tab or tooltip. Keep tab synchronization opt-in.
- Use the theme's system/light/dark modes and local system fonts. The stylesheet scopes typography and interaction feedback to documentation content; do not add page-entry animation, parallax, autoplay, external fonts or a JavaScript animation package. Respect `prefers-reduced-motion` for any site-owned motion.
- Reuse approved local logos and favicon assets, repository links, and palette choices. Add a source edit link only when the branch, source path and reader access are known. Check long code and tables on narrow screens; keep horizontal scrolling inside the component.
- In an authorized browser preview, check a narrow viewport and a desktop viewport, keyboard focus, navigation and search, switching palettes, reduced motion, and the URL prefix. Check actual controls if the site uses tabs, diagrams or media. A build alone does not prove accessibility or offline behavior.
- Review internal destinations against the generated deployment artifact, not only the Markdown tree or a live preview that includes drafts. Check changed anchors and representative deep links under the intended prefix with the existing local checker or browser. Keep optional external-link audits separate; do not make a local docs task depend on external probes.
- Prefer the project's existing prose checks. Add a dedicated rule only for a recurring, observable problem such as incorrect product terminology. Keep rules scoped to reader-facing prose, excluding generated output, code examples and literal errors. Do not equate a clean prose check with factual accuracy.

## Select extensions by reader need

The template enables native `gh-admonitions` for GitHub-style alerts. It adds no package and leaves the pinned renderer's default Markdown extensions in place. Do not copy entire plugin lists or replace the Markdown extension table to enable one feature.

| Need | Opt-in configuration | Validate |
| --- | --- | --- |
| A small or curated portal | Keep `[project].nav` as the sole navigation owner. Add section landing pages when they help readers choose a path. | Landing links, menu labels and page order. |
| Different teams own different folders | Use `[project.plugins.awesome-nav]` and `.nav.yml` alongside the content; remove competing `nav`. | Ordering, glob matches and hidden entries. `not_in_nav` does not apply to generated Awesome Nav. |
| Authors want to maintain the table of contents in Markdown | Use `[project.plugins.literate-nav]` and `docs/SUMMARY.md` (relative to the template's `docs_dir`); remove competing `nav`. | Nested links, order and missing targets. Never combine both navigation plugins. |
| An existing public URL moves | Use `[project.plugins.redirects.redirect_maps]` with an explicit old-to-new map. | Open links to the old page, including any moved anchor, under the intended hosting prefix. |
| A large reference needs filtering | Consider native `tags` once authors have an agreed vocabulary and a reader-facing listing. | Each tag points to useful content; labels do not duplicate navigation. |
| A known nonpublic file would otherwise get built | Move it outside `docs_dir`. Use native `exclude` only as a second safeguard for named paths. | Check the generated output and search index; hidden navigation is not access control. |

Use the [official compatibility matrix](https://zensical.org/docs/compatibility/mkdocs/plugins/) and the pinned implementation together. An unsupported plugin or ignored option can silently do nothing, even when a strict build succeeds. Verify the feature itself. Keep blog/RSS, social cards, `llms.txt`, lightboxes, analytics, external assets and custom JS off unless a specific requirement and review justify them. Do not copy executable macros, remote feeds or comment/chat widgets from example sites.

### Patterns worth reusing

- [Ultralytics Handbook](https://github.com/ultralytics/handbook): clear onboarding entry point, strict validation before delivery, and separation of local preview from production-only integrations.
- [Wcowin's configuration](https://github.com/Wcowin/Wcowin.github.io/blob/2ae0a11d9f6d51b30a3d7a64113e43ff0b76d7a8/zensical.toml): topic landing pages and repository/edit links, not its remote scripts or widgets.
- [Survivalcraft.dev](https://github.com/TheNoswad/Survivalcraft.dev): document both container and native preview and common setup failures. Retain the local template's pinned image, read-only mounts and loopback mapping rather than copying the upstream container flags.
- [fnayou's documentation track](https://github.com/fnayou/agent-skills/blob/170bf18131b7ede92939001d81e5ab3653e0b34e/skills/project-presentation/references/docs-track.md): separate public content from internal notes, reuse the existing brand and test accessibility and the Pages subpath. No assets, scripts or theme overrides were imported.

## Optional GitHub Pages publication

Publication is a separate decision. Review every file in `site/`, not only pages in navigation. Markdown can contain executable HTML, and local assets can expose private information. Build only trusted sources and reviewed configuration.

After explicit approval:

1. Confirm the destination repository, canonical URL, and content audience.
2. Enable GitHub Pages with GitHub Actions in the repository settings.
3. Configure the `github-pages` environment with the intended branch restrictions and required reviewers where available.
4. Review `templates/github-pages.yml.example`, its action pins, and the project's hash-locked binary dependencies.
5. Copy the example to `.github/workflows/docs-pages.yml` through the normal reviewed change process. Do not overwrite an existing workflow.
6. Dispatch it manually from the default branch after approval.

The example has no push or pull-request trigger. It builds `docs-site/` with read-only repository permission, uploads only `docs-site/site`, and gives Pages/OIDC permissions only to the deployment job. It neither renders media nor installs Scalar. Pre-generated media must already be reviewed site assets. No deployment or account configuration occurs merely by copying the local template.

The four top-level action commits were resolved from official repositories on 2026-10-19, and their `action.yml` files were inspected. The pinned upload-pages-artifact v3 action invokes `actions/upload-artifact@v4` internally. This transitive moving tag means the workflow is not a fully immutable action dependency graph. Review that residual dependency before activation. The runner image and Python patch release can also change; the package lock pins Python packages, not the entire execution environment.

## Sources and scope

- [Zensical configuration](https://zensical.org/docs/setup/basics/), [fonts](https://zensical.org/docs/setup/fonts/), [navigation](https://zensical.org/docs/setup/navigation/), and [preview](https://zensical.org/docs/usage/preview/): configuration and commands. These are current upstream docs, not a versioned 0.0.71 documentation snapshot.
- Pinned [Zensical configuration implementation](https://github.com/zensical/zensical/blob/786383193ba87e7091456e3e30926375b1510127/python/zensical/config.py#L79) for Markdown defaults; [palette](https://zensical.org/docs/setup/colors/), [code blocks](https://zensical.org/docs/authoring/code-blocks/), [grids](https://zensical.org/docs/authoring/grids/), and [W3C motion guidance](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) for authoring and UX.
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages): artifact deployment, permissions, and environment requirements.
- [checkout v4 source](https://github.com/actions/checkout/blob/11d5960a326750d5838078e36cf38b85af677262/action.yml)
- [setup-python v5 source](https://github.com/actions/setup-python/blob/a26af69be951a213d495a4c3e4e4022e16d87065/action.yml)
- [upload-pages-artifact v3 source](https://github.com/actions/upload-pages-artifact/blob/56afc609e74202658d3ffba0e8f6dda462b719fa/action.yml)
- [deploy-pages v4 source](https://github.com/actions/deploy-pages/blob/d6db90164ac5ed86f2b6aed7e0febac5b3c0c03e/action.yml)

Read the installed Archify and HyperFrames skills for their local adapters and media contracts. This reference does not replace those instructions or authorize rendering, verification, installation, or publication.
