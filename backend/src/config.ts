import fs from "fs";
import path from "path";

type AppConfig = {
  host: string;
  port: number;
};

export function loadConfig(): AppConfig {
  const configPath = path.resolve(__dirname, "..", "config.json");
  const raw = fs.readFileSync(configPath, "utf-8").trim();
  const parsed = JSON.parse(raw) as Partial<AppConfig>;

  if (!parsed.host || typeof parsed.host !== "string") {
    throw new Error("config.json must include a string 'host'");
  }

  if (typeof parsed.port !== "number" || Number.isNaN(parsed.port)) {
    throw new Error("config.json must include a numeric 'port'");
  }
  console.log(configPath);
console.log(raw);
  return {
    host: parsed.host,
    port: parsed.port,
  };
}
