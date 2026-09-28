import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import EmbeddedPostgres from "embedded-postgres";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const databaseDir = path.join(root, ".postgres");
const port = Number(process.env.POSTGRES_PORT ?? 54329);
const user = process.env.POSTGRES_USER ?? "postgres";
const password = process.env.POSTGRES_PASSWORD ?? "postgres";
const database = process.env.POSTGRES_DB ?? "intelli_africa";

await mkdir(databaseDir, { recursive: true });

const postgres = new EmbeddedPostgres({
  databaseDir,
  user,
  password,
  port,
  persistent: true,
});

if (!existsSync(path.join(databaseDir, "PG_VERSION"))) {
  await postgres.initialise();
}

await postgres.start();

try {
  await postgres.createDatabase(database);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  if (!/already exists/i.test(message)) {
    throw error;
  }
}

console.log(
  `PostgreSQL ready on postgresql://${user}:${password}@localhost:${port}/${database}?schema=public`,
);

const stop = async () => {
  await postgres.stop();
  process.exit(0);
};

process.on("SIGINT", stop);
process.on("SIGTERM", stop);

await new Promise(() => {});
