// Entry for "Name a Tiny Holiday for Today" (make.fun).
// Writes one line (at most 140 characters) to /output/entry.txt: a small
// holiday for a Monday, forgiving the weekend plans that slipped.
import { mkdirSync, writeFileSync } from "node:fs";

const TINY_HOLIDAY_LINE = `Second-Chance Monday: the day unfinished weekend plans get forgiven, reheated, and quietly moved to next Saturday.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TINY_HOLIDAY_LINE, "utf8");
