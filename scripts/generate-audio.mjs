import { mkdir, writeFile, readFile, stat, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import os from "node:os";

import { lessonsGrade5to6 } from "../src/data/lessons/grade5-6.ts";
import { lessonsGrade7to8 } from "../src/data/lessons/grade7-8.ts";
import { lessonsGrade9to11 } from "../src/data/lessons/grade9-11.ts";

const lessons = [...lessonsGrade5to6, ...lessonsGrade7to8, ...lessonsGrade9to11];

const VOICES = {
  uz: "uz-UZ-SardorNeural",
  ru: "ru-RU-DmitryNeural",
  en: "en-US-AndrewNeural",
};

const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyLocale = args.find((a) => a.startsWith("--locale="))?.split("=")[1];
const onlySlug = args.find((a) => a.startsWith("--only="))?.split("=")[1];
const locales = onlyLocale ? [onlyLocale] : Object.keys(VOICES);

const UV_BIN = process.env.UV_BIN || "uv";
const outDir = path.join(process.cwd(), "public", "audio", "lessons");

function buildText(lesson, locale) {
  const parts = [lesson.title[locale], lesson.summary[locale]];
  for (const section of lesson.sections) {
    parts.push(section.heading[locale], ...section.paragraphs[locale]);
  }
  if (lesson.keyTerms?.length) {
    parts.push("Asosiy tushunchalar.");
    for (const term of lesson.keyTerms) {
      parts.push(`${term.term[locale]}: ${term.definition[locale]}`);
    }
  }
  return parts.join("\n\n");
}

function run(cmd, cmdArgs) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, cmdArgs, { stdio: ["ignore", "pipe", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (d) => (stderr += d.toString()));
    child.stdout.on("data", () => {});
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`exit ${code}: ${stderr.split("\n").filter(Boolean).slice(-3).join(" | ")}`));
    });
  });
}

async function exists(file) {
  try {
    const info = await stat(file);
    return info.size > 5000;
  } catch {
    return false;
  }
}

function chunkText(text, maxChars = 800) {
  const sentences = text.split(/(?<=[.!?…])\s+/u).flatMap((s) => {
    if (s.length <= maxChars) return [s];
    const parts = [];
    for (let i = 0; i < s.length; i += maxChars) parts.push(s.slice(i, i + maxChars));
    return parts;
  });
  const chunks = [];
  let current = "";
  for (const sentence of sentences) {
    if (current && current.length + sentence.length + 1 > maxChars) {
      chunks.push(current);
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function synthesizeChunk(text, voice, outFile) {
  const tmp = path.join(os.tmpdir(), `lesson-${Date.now()}-${Math.random().toString(36).slice(2)}.txt`);
  await writeFile(tmp, text, "utf8");
  try {
    await run(UV_BIN, [
      "run",
      "--with",
      "edge-tts",
      "--no-progress",
      "edge-tts",
      "--voice",
      voice,
      "--rate=-4%",
      "--file",
      tmp,
      "--write-media",
      outFile,
    ]);
    const size = (await stat(outFile)).size;
    if (size < 1000) throw new Error("audio too small");
  } finally {
    await rm(tmp, { force: true }).catch(() => {});
  }
}

async function synthesize(text, voice, outFile) {
  const chunks = chunkText(text);
  const buffers = [];
  for (const [index, chunk] of chunks.entries()) {
    const part = path.join(os.tmpdir(), `lesson-part-${Date.now()}-${index}-${Math.random().toString(36).slice(2)}.mp3`);
    let lastError = null;
    try {
      for (let attempt = 1; attempt <= 5; attempt += 1) {
        try {
          await synthesizeChunk(chunk, voice, part);
          lastError = null;
          break;
        } catch (error) {
          lastError = error;
          await new Promise((r) => setTimeout(r, attempt * 12000));
        }
      }
      if (lastError) throw lastError;
      buffers.push(await readFile(part));
    } finally {
      await rm(part, { force: true }).catch(() => {});
    }
    // Edge throttles rapid multi-chunk synthesis; a short pause keeps later chunks from failing.
    if (index < chunks.length - 1) await new Promise((r) => setTimeout(r, 7000));
  }
  await writeFile(outFile, Buffer.concat(buffers));
}

await mkdir(outDir, { recursive: true });

const jobs = [];
for (const lesson of lessons) {
  if (onlySlug && lesson.slug !== onlySlug) continue;
  for (const locale of locales) jobs.push({ lesson, locale });
}

console.log(`Jobs: ${jobs.length} (voice: ${locales.map((l) => VOICES[l]).join(", ")})`);
let done = 0;
let skipped = 0;
const failures = [];

for (const [index, { lesson, locale }] of jobs.entries()) {
  const outFile = path.join(outDir, `${lesson.slug}.${locale}.mp3`);
  if (!force && (await exists(outFile))) {
    skipped += 1;
    console.log(`[${index + 1}/${jobs.length}] skip ${lesson.slug} (${locale})`);
    continue;
  }
  const label = `[${index + 1}/${jobs.length}] ${lesson.slug} (${locale})`;
  try {
    await synthesize(buildText(lesson, locale), VOICES[locale], outFile);
    const size = (await stat(outFile)).size;
    console.log(`${label} -> ${(size / 1024).toFixed(0)} KB`);
    done += 1;
  } catch (error) {
    console.log(`${label} FAILED: ${error.message}`);
    failures.push(`${lesson.slug}.${locale}`);
    await new Promise((r) => setTimeout(r, 20000));
  }
  await new Promise((r) => setTimeout(r, 5000));
}

console.log(`\nGenerated: ${done}, skipped: ${skipped}, failed: ${failures.length}`);
if (failures.length) {
  console.log("Failed:", failures.join(", "));
  process.exitCode = 1;
}
