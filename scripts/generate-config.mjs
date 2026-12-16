import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const outputArg = process.argv.indexOf("--output");
const output = resolve(root, outputArg >= 0 ? process.argv[outputArg + 1] : "config.js");

async function localEnv() {
  try {
    const source = await readFile(resolve(root, ".env"), "utf8");
    return Object.fromEntries(source.split(/\r?\n/).flatMap((line) => {
      const clean = line.trim();
      if (!clean || clean.startsWith("#") || !clean.includes("=")) return [];
      const at = clean.indexOf("=");
      const key = clean.slice(0, at).trim();
      let value = clean.slice(at + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      return [[key, value]];
    }));
  } catch (error) {
    if (error?.code === "ENOENT") return {};
    throw error;
  }
}

const file = await localEnv();
const value = (name, fallback = "") => process.env[name] ?? file[name] ?? fallback;
const config = {
  PUBLIC_API_TOKEN: value("STARRP_PUBLIC_API_TOKEN"),
  API_URL: value("STARRP_API_URL", "https://rp-api.star.dev.br"),
  APP_URL: value("STARRP_APP_URL", "https://rp.star.dev.br"),
  GTM_ID: value("STARRP_GTM_ID"),
  GA4_ID: value("STARRP_GA4_ID"),
  GOOGLE_ADS_ID: value("STARRP_GOOGLE_ADS_ID"),
  GOOGLE_ADS_CONVERSION_LABEL: value("STARRP_GOOGLE_ADS_CONVERSION_LABEL"),
};

await writeFile(output, `window.STARRP_ENV = ${JSON.stringify(config, null, 2)};\n`, "utf8");
console.log(`Configuração pública gerada em ${output}`);
