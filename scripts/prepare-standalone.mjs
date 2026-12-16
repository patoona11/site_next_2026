import { access, cp, mkdir } from "node:fs/promises";

const projectRoot = new URL("../", import.meta.url);
const standaloneRoot = new URL("../.next/standalone/", import.meta.url);

await access(standaloneRoot);

const copies = [
  [new URL("public/", projectRoot), new URL("public/", standaloneRoot)],
  [new URL(".next/static/", projectRoot), new URL(".next/static/", standaloneRoot)],
];

for (const [source, destination] of copies) {
  await mkdir(destination, { recursive: true });
  await cp(source, destination, { recursive: true, force: true });
}

console.log("Standalone assets prepared.");
