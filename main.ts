// Final boss naming entry: one epic name, nothing else, written for the judge.
import { mkdirSync as ensureDir, writeFileSync as putFile } from "node:fs";

const bossName = "VORATH, THE LAST PRAYER";
const targetDir = "/output";

ensureDir(targetDir, { recursive: true });
putFile(targetDir + "/entry.txt", bossName, "utf8");
console.log("boss name written:", bossName);
