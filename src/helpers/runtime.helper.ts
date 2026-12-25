// Runtime related helper codes

import type { ConsumerRuntime } from "../types/runtime.types.js";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
/**
 * function to check which runtime the consumer is using
 * currently only `bun` and `nodejs` will be supported
 */

export function checkConsumerRuntime(cwd: string): ConsumerRuntime {
  // 1. Lock files (most reliable signal)
  if (existsSync(join(cwd, "bun.lockb")) || existsSync(join(cwd, "bun.lock")))
    return "bun";

  // 2. package.json heuristics
  const pkgPath = join(cwd, "package.json");
  if (existsSync(pkgPath)) {
    const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
    // "packageManager": "bun@1.2.3" (corepack field)
    if (pkg.packageManager?.startsWith("bun")) return "bun";
    // scripts that invoke bun
    if (
      Object.values(pkg.scripts ?? {}).some(
        (s) => typeof s === "string" && s.includes("bun "),
      )
    )
      return "bun";
  }

  // 3. Fallback
  if (
    existsSync(join(cwd, "package-lock.json")) ||
    existsSync(join(cwd, "yarn.lock")) ||
    existsSync(join(cwd, "pnpm-lock.yaml"))
  )
    return "nodejs";

  return "unknown";
}
