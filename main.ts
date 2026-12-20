// Three Alarms, Wrong Human
// One-line excuse for forgetting a birthday: prepared-but-misfired.
// The speaker did everything right, then spent it all on the wrong person.
import { mkdirSync, writeFileSync } from "node:fs";

// Three proofs of effort, then the twist spends them on the wrong human.
const effort = "I bought your card in March, set three alarms,";
const misfire = "and wished your dentist a very happy birthday.";
const line = `${effort} ${misfire}`;

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`line breaks the gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`wrote /output/entry.txt (${line.length} chars)`);
