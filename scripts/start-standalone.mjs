import { access } from "node:fs/promises";

const serverPath = new URL("../.next/standalone/server.js", import.meta.url);

try {
  await access(serverPath);
} catch {
  console.error("Standalone build not found. Run `npm ci` and `npm run build` before `npm start`.");
  process.exit(1);
}

process.env.PORT ||= "3100";
process.env.HOSTNAME ||= "0.0.0.0";

await import(serverPath.href);
