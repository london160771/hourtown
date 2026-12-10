import { writeFile } from "node:fs/promises";
import { generateSample } from "../src/core/sample/generate.js";

const target = new URL("../src/data/sample-city.json", import.meta.url);
await writeFile(target, `${JSON.stringify(generateSample(), null, 2)}\n`);
console.log("wrote src/data/sample-city.json");
