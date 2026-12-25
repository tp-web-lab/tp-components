/** Build a flat, portable inventory for a static tp-metronome-player directory. */
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const directory = process.argv[2];
if (!directory) throw Error("Usage: pnpm songs:index <song-directory>");
const root = resolve(directory);
const index = join(root, "index.json");

async function collect(folder, prefix = "") {
  const songs = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "index.json") continue;
    const path = prefix + entry.name;
    if (entry.isFile()) songs.push(path);
    else if (entry.isDirectory()) songs.push(...await collect(join(folder, entry.name), path + "/"));
  }
  return songs;
}

const paths = (await collect(root)).sort();
const previous = await readFile(index, "utf8").catch(error => {
  if (error.code !== "ENOENT") throw error;
  return null;
});
if (previous !== null) {
  const entries = JSON.parse(previous);
  if (!Array.isArray(entries) || !entries.every(item => typeof item === "string")) {
    throw Error(`Refusing to overwrite an unrelated file at ${index}`);
  }
}
await writeFile(index, JSON.stringify(paths, null, 2) + "\n");
console.log(`Indexed ${paths.length} song files in ${index}`);
