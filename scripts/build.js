import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
await mkdir("dist/src",{recursive:true});
for(const file of ["index.html","styles.css","premium.css","favicon.svg"])await cp(file,"dist/"+file);
await cp("src/app.js","dist/src/app.js");await cp("src/scene.js","dist/src/scene.js");await cp("src/weather.js","dist/src/weather.js");
const html=await readFile("dist/index.html","utf8");
if(!html.includes("./src/app.js")||!html.includes("./styles.css"))throw new Error("Build output is missing app assets");
if(!existsSync("dist/src/weather.js"))throw new Error("Weather module missing from build");
console.log("Static production build created in dist/.");