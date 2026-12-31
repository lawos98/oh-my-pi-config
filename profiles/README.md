# Models and profiles

`profiles.yml` is the launcher's single configuration file. It is not a native
OMP overlay: use `ohMyPi`, not `omp --config profiles/profiles.yml`.

```sh
ohMyPi -model=astra -type=research
ohMyPi --model luna --type backend --cwd /path/to/service
ohMyPi -model=sol -type=frontend --inspect
```

Defaults are `luna` and `backend`. Options accept `=value` or a separate value.
Use `--` before prompt text that resembles an option.

## Models

| Alias | Provider/model | Reasoning |
| --- | --- | --- |
| `luna` | `openai-codex/gpt-6-luna` | Varies by role |
| `luna-github` | `github-copilot/gpt-6-luna` | Varies by role |
| `astra` | `openai-codex/gpt-6.3-astra` | Varies by role |
| `astra-github` | `github-copilot/gpt-6.3-astra` | Varies by role |
| `sol` | `openai-codex/gpt-6.2-sol` | Varies by role |
| `sol-github` | `github-copilot/gpt-6.2-sol` | Varies by role |
| `terra` | `openai-codex/gpt-6.1-terra` | Varies by role |
| `terra-github` | `github-copilot/gpt-6.1-terra` | Varies by role |
| `f2p` | `lm-studio/qwen4-35b-a3b-uncensored` | No reasoning suffix configured |

Every configured role uses its preset's model, including `task`, `smol`, `commit`,
and `tiny`. Explicit model overrides still win. These names do not guarantee
provider access, availability, pricing, or support for a reasoning level.

The `-github` variants preserve the corresponding base preset's
role and reasoning settings; only the provider changes. The unsuffixed presets
continue to use OpenAI Codex, and the default remains `luna`.

```sh
ohMyPi -model=sol-github -type=backend
ohMyPi -model=astra-github -type=research
```

`-model=local` is a [limited launcher mode](../bin/README.md#limited-lm-studio-mode),
not a separate preset. It uses the `f2p` model without profile skills, commands
or MCP servers.

## Profiles

| Type | Intended work |
| --- | --- |
| `master` | All enabled skills and MCP servers, including locally configured integrations |
| `backend` | Kotlin, Spring, APIs, PostgreSQL, and observability |
| `frontend` | TypeScript, React, browser behavior, and interface implementation |
| `research` | Cited research, technical documentation, specifications, ADRs, handbook design, media analysis, and authorized reverse engineering |

`backend`, `frontend`, and `research` combine their skills and MCP servers with the
global lists and remove duplicates. `master` sets `allResources: true` instead.
`ohMyPi -type=master --inspect` shows `["*"]` for skills and MCP servers because
OMP discovers them at launch. This does not enable disabled integrations.
The limited `-model=local` mode ignores profile resources even with `master`.

All standard model presets and profiles share the same
[five commands](../docs/COMMANDS.md), including `/research-report` and its
global `research-writing` skill.

Research adds `documentation-review`, `feature-design`, `software-architecture`, `writing-for-agents`, `skill-creator`, and `impeccable` for authoring. `/developer-docs` uses the review specialist for audits and improvements. Research inherits prose guidance, Archify, `service-documentation` and `/developer-docs`. Choosing this profile does not install an MCP connection or command.

Request specifications and ADRs in natural language. Substantial documentation is layered and thorough; specifications cover behavior plus necessary design, with execution plans separate. New handbooks default to standalone interactive HTML diagrams from Archify unless the repository has another convention. Follow the [skill guide](../docs/SKILLS.md#documentation-and-agent-guidance) for ownership and supporting references. Update affected documentation with relevant changes and invoke audits when needed; no background checker or CI is added.

## Editing the catalog

- Add model selectors under `models.<alias>.modelRoles`. Keep the full role map
  so native settings cannot supply a different model for an omitted role.
- Add skill names under `global.skills` or `types.<type>.skills`.
- Put command files in `agent/commands/`. List required names once in `global.commands`, without `/` or `.md`. Other files in that directory remain available in every profile.
- Add MCP names only after configuring their connections privately. The public
  snapshot includes a GitNexus example and pinned GitHub/Context7 plugin metadata.
  Other selected integrations are optional and require local setup.

`--inspect` prints the selected names and role settings without starting OMP.
`fileCommands` lists Markdown files from `agent/commands/`. A required command without a file appears in `unavailableCommands` and blocks launch. Inspection does not check installed skills or MCP servers.

## Boundaries

The launcher adds a temporary settings overlay and status label.
It passes skill and MCP names to OMP except in `master`. Project, built-in and plugin commands
remain available. Profile selection is not a sandbox.

Extra native `--config` files load before the launcher overlay. Native role flags
can explicitly override model roles. The launcher rejects options that bypass
its model/resource selection, such as `--profile`, `--provider`, and `--extension`.
Use plain `omp` when you need those native modes.

Restart after changing catalogs, adding resources, or switching projects.
