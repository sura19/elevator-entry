// Elevator Excuse entry: writes the elevator's one-line excuse to
// /output/entry.txt for the judge. Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// Final line, picked after mock-judging 14 candidates against the
// strongest field lines: a petty grudge against two fare-dodging
// pigeons on the cab roof, punchline ("rent is due") in the back half.
const line =
  "I stopped between 11 and 12 because two pigeons have been riding free on my roof since spring, cooing through my vent at every floor, and today rent is due.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
