import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = fileURLToPath(new URL(".", import.meta.url));

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });

const localShots = join(here, "screenshots");
if (existsSync(localShots)) {
  cpSync(localShots, join(out, "screenshots"), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
});
// buildDossier mengembalikan Uint8Array berisi canonical JSON bytes — tulis langsung, tanpa JSON.stringify.
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`Build selesai: ${out}`);
