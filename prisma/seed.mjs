import fs from "node:fs";
import path from "node:path";
import { createStore } from "../packages/domain/src/platform.mjs";

const outDir = path.join(process.cwd(), "prisma", "seed-output");
fs.mkdirSync(outDir, { recursive: true });
const store = createStore();
fs.writeFileSync(path.join(outDir, "seed-users.json"), JSON.stringify(store.users.map(({ passwordHash, ...user }) => user), null, 2));
fs.writeFileSync(path.join(outDir, "seed-institutions.json"), JSON.stringify(store.institutions, null, 2));
process.stdout.write(`Seed fixtures written to ${outDir}\n`);
