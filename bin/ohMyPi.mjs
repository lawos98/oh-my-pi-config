#!/usr/bin/env bun
// Local adaptation of lawos98/oh-my-pi-config@748e4ec84e82679eb2a702adbb8cfa038dd562f7.
// Use the installed OMP CLI, not its unpublished source-layout interfaces.
import { mkdtempSync, realpathSync, rmSync, statSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(realpathSync(fileURLToPath(import.meta.url))), "..");
const manifestPath = join(root, "profiles", "profiles.yml");
const globalCommands = join(root, "agent", "commands");
const reserved = new Set([
  "--profile", "--alias", "--preset", "--provider", "--skills", "--skill", "--no-skills",
  "--only-mcp", "--extension", "-e", "--hook", "--no-extensions", "--trusted-extension", "--plugin-dir",
]);

function absolute(path) {
  return resolve(path === "~" ? homedir() : path.startsWith("~/") ? join(homedir(), path.slice(2)) : path);
}

function parseArgs(args, defaults) {
  const options = { ...defaults, cwd: process.cwd(), configs: [], forwarded: [] };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const equals = arg.indexOf("=");
    const flag = equals < 0 ? arg : arg.slice(0, equals);
    if (arg === "--") {
      options.forwarded.push(...args.slice(i));
      break;
    }
    if (arg === "-h" || arg === "--help") return { help: true };
    if (arg === "--inspect") {
      options.inspect = true;
      continue;
    }
    if (reserved.has(flag)) throw new Error(`${flag} bypasses launcher selection; use plain omp`);
    switch (flag) {
      case "-model": case "--model": case "-type": case "--type": case "--cwd": case "--config": {
        const value = equals < 0 ? args[++i] : arg.slice(equals + 1);
        if (!value || value.startsWith("-")) throw new Error(`${flag} requires a value`);
        if (flag === "--cwd") options.cwd = absolute(value);
        else if (flag === "--config") options.configs.push(absolute(value));
        else options[flag.endsWith("model") ? "model" : "type"] = value;
        break;
      }
      default:
        options.forwarded.push(arg);
    }
  }
  return options;
}

function select(table, key, kind) {
  if (!Object.hasOwn(table, key)) {
    throw new Error(`Unknown ${kind} '${key}'. Available: ${Object.keys(table).join(", ")}`);
  }
  return table[key];
}

function resourceNames(global, selected, key) {
  if (![global[key], selected[key]].every(list => Array.isArray(list) &&
    list.every(value => typeof value === "string" && value.trim() && !value.includes(",")))) {
    throw new Error(`${key} must be a list of nonempty names without commas`);
  }
  return [...new Set([...global[key], ...selected[key]])];
}

async function launch(options, plan) {
  const omp = Bun.which("omp");
  if (!omp) throw new Error("omp is not on PATH");
  const temp = mkdtempSync(join(tmpdir(), "ohMyPi-"));
  const cleanup = () => rmSync(temp, { recursive: true, force: true });
  let child;
  const onInterrupt = () => { if (!child) process.exit(130); };
  const onTerminate = () => { if (child) child.kill("SIGTERM"); else process.exit(143); };
  process.once("exit", cleanup);
  process.on("SIGINT", onInterrupt);
  process.on("SIGTERM", onTerminate);
  try {
    if (plan.model === "local") {
      const { localArgs } = await import("./local.mjs");
      const args = await localArgs(temp, plan, options.forwarded);
      child = Bun.spawn([omp, "--cwd", options.cwd, ...args], {
        env: { ...process.env, PI_CODING_AGENT_DIR: temp },
        stdin: "inherit", stdout: "inherit", stderr: "inherit",
      });
      process.exitCode = await child.exited;
      return;
    }
    if (process.stdout.isTTY && process.env.TERMINAL_EMULATOR === "JetBrains-JediTerm") {
      // Let OMP redraw on resize instead of letting JediTerm reflow full-width rows.
      const terminalConfig = join(temp, "terminal.yml");
      const theme = "titanium-ultraviolet-jediterm";
      await Bun.write(terminalConfig, Bun.YAML.stringify({
        tui: { screen: "fullscreen" },
        theme: { dark: theme, light: theme },
      }));
      options.configs.unshift(terminalConfig);
    }
    const overlay = join(temp, "config.yml");
    await Bun.write(overlay, Bun.YAML.stringify({ ...plan.modelSettings, modelRoles: plan.modelRoles }));
    await Bun.write(join(temp, "index.js"), `export default function (pi) {
  pi.on("session_start", (_event, ctx) => ctx.ui.setStatus("ohMyPi.profile", ${JSON.stringify(plan.statusLabel)}));
  ${plan.modelInstructions ? `pi.on("before_agent_start", event => ({
    systemPrompt: [...event.systemPrompt, ${JSON.stringify(plan.modelInstructions)}],
  }));` : ""}
}
`);
    const defaultModel = plan.modelRoles.default;
    const autoSuffix = ":auto";
    // OMP accepts auto via --thinking, but not as a --model suffix.
    const modelArgs = defaultModel.endsWith(autoSuffix)
      ? ["--model", defaultModel.slice(0, -autoSuffix.length), "--thinking", "auto"]
      : ["--model", defaultModel];
    child = Bun.spawn([
      omp, "--cwd", options.cwd,
      ...options.configs.flatMap(path => ["--config", path]),
      "--config", overlay, ...modelArgs,
      ...(plan.allResources ? [] : ["--skills", plan.skills.join(","), "--only-mcp", plan.mcpServers.join(",")]),
      "--extension", temp, ...options.forwarded,
    ], { stdin: "inherit", stdout: "inherit", stderr: "inherit" });
    process.exitCode = await child.exited;
  } finally {
    process.off("exit", cleanup);
    process.off("SIGINT", onInterrupt);
    process.off("SIGTERM", onTerminate);
    cleanup();
  }
}

async function main() {
  const manifest = Bun.YAML.parse(await Bun.file(manifestPath).text());
  const options = parseArgs(process.argv.slice(2), manifest.defaults);
  if (options.help) {
    console.log(`Usage: ohMyPi [-model=${manifest.defaults.model}] [-type=${manifest.defaults.type}] [OMP options] [prompt]

Models: ${Object.keys(manifest.models).join(", ")}, local (limited LM Studio mode, optional -p prompt)
Profiles: ${Object.keys(manifest.types).join(", ")}
-model/--model and -type/--type accept either =value or a separate value.
--cwd sets the project; --config adds an OMP overlay. Use -- before option-like prompts.
--inspect reports local selections without starting OMP, calling a model, or connecting MCPs.

Profiles scope skills and MCP servers. Commands in agent/commands are global.
-type=master uses all enabled resources (* means native discovery in --inspect).
-model=local ignores profile resources, including master.
Project and plugin commands remain native. This isn't a permission boundary.
`);
    return;
  }
  const env = process.env;
  const nativeProfile = (env.OMP_PROFILE ?? env.PI_PROFILE ?? "").trim();
  if ((nativeProfile && nativeProfile !== "default") ||
    (env.PI_CODING_AGENT_DIR && absolute(env.PI_CODING_AGENT_DIR) !== join(root, "agent")) ||
    (env.PI_CONFIG_DIR && env.PI_CONFIG_DIR !== ".omp")) {
    throw new Error("Use plain omp with a relocated config directory or isolated native profile");
  }
  if (!statSync(options.cwd, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error(`Not a directory: ${options.cwd}`);
  }
  const { model, type } = options;
  const selected = select(manifest.types, type, "profile");
  if (model === "local") {
    if (options.configs.length) throw new Error("local does not accept additional config files");
    const plan = {
      model, cwd: options.cwd, modelRoles: manifest.models.f2p.modelRoles,
      tools: ["read", "grep", "glob", "edit"], skills: [], mcpServers: [],
    };
    if (options.inspect) return console.log(JSON.stringify(plan, null, 2));
    return launch(options, plan);
  }
  const modelProfile = select(manifest.models, model, "model");
  const allResources = selected.allResources === true;
  const skills = allResources ? ["*"] : resourceNames(manifest.global, selected, "skills");
  const mcpServers = allResources ? ["*"] : resourceNames(manifest.global, selected, "mcpServers");
  if (!skills.length || !mcpServers.length) throw new Error("An empty skill or MCP selection would load all resources");
  const plan = {
    model, type, cwd: options.cwd, manifest: manifestPath, statusLabel: `${model} - ${type}`,
    modelRoles: modelProfile.modelRoles, modelSettings: modelProfile.settings ?? {},
    modelInstructions: modelProfile.instructions ?? "", allResources, skills, mcpServers,
  };
  if (typeof plan.modelRoles?.default !== "string" || !plan.modelRoles.default) {
    throw new Error(`Missing default model for '${model}'`);
  }
  const requiredCommands = manifest.global.commands;
  if (!Array.isArray(requiredCommands) || !requiredCommands.every(name => typeof name === "string" && /^[a-z0-9][a-z0-9-]*$/.test(name))) {
    throw new Error("global.commands must be a list of command names without extensions");
  }
  const commands = statSync(globalCommands, { throwIfNoEntry: false })?.isDirectory()
    ? Array.from(new Bun.Glob("*.md").scanSync({ cwd: globalCommands }), file => file.slice(0, -3)).sort()
    : [];
  const unavailableCommands = requiredCommands.filter(name => !commands.includes(name));
  if (options.inspect) {
    console.log(JSON.stringify({ ...plan, commands, fileCommands: commands, unavailableCommands }, null, 2));
    return;
  }
  if (unavailableCommands.length) throw new Error(`Missing command files: ${unavailableCommands.join(", ")}`);
  await launch(options, plan);
}

try {
  await main();
} catch (error) {
  console.error(`ohMyPi: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
