#!/usr/bin/env node
/**
 * Fails if any tracked file looks like it contains a credential, a private
 * key, or a personal phone number. Run by the tests and in CI.
 *   node scripts/secret-scan.mjs
 * It never prints the matched value, only the file and line.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const patterns = [
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["AWS key", /\bAKIA[0-9A-Z]{16}\b/],
  ["GitHub token", /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36}\b|\bgithub_pat_[A-Za-z0-9_]{40,}/],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ["Stripe live key", /\b[sr]k_live_[A-Za-z0-9]{16,}/],
  ["Vercel token", /\bvercel_[A-Za-z0-9]{24,}\b/i],
  ["OpenAI/Anthropic key", /\bsk-(ant-)?[A-Za-z0-9_-]{32,}/],
  ["password assignment", /\b(password|passwd|secret|api[_-]?key|token)\s*[:=]\s*["'][^"'\s]{8,}["']/i],
  ["UK mobile number", /(?<![\d])(?:\+44\s?7|07)\d{3}\s?\d{3}\s?\d{3}(?![\d])/],
];
// Ofcom's reserved drama numbers (07700 900000–900999) are safe examples.
const allowed = [/(07|\+44\s?7)700\s?900\d{3}/];
const skip = /(^|\/)(package-lock\.json|legacy\/|.*\.(png|jpe?g|webp|avif|ico|woff2?|pdf))$/;

const files = execFileSync("git", ["ls-files"], { encoding: "utf8" }).split("\n").filter((f) => f && !skip.test(f) && !f.startsWith("legacy/"));
const hits = [];
for (const f of files) {
  let text;
  try { text = readFileSync(f, "utf8"); } catch { continue; }
  text.split("\n").forEach((line, i) => {
    for (const [name, re] of patterns) {
      if (re.test(line) && !allowed.some((a) => a.test(line))) hits.push(`${f}:${i + 1} possible ${name}`);
    }
  });
}
if (hits.length) {
  console.error(`Secret scan: ${hits.length} finding(s)\n${hits.join("\n")}`);
  process.exit(1);
}
console.log(`Secret scan: ${files.length} tracked files clean.`);
