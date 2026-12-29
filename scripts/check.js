import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
const files=["src/app.js","src/weather.js"];
for(const file of files){const source=await readFile(file,"utf8");if(!source.trim())throw new Error(file+" is empty");}
await import(pathToFileURL(new URL("../src/weather.js",import.meta.url).pathname).href);
console.log("Source files exist and weather module imports successfully.");