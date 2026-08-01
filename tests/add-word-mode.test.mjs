import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { selectAddMode } from "../src/lib/add-word-mode.ts";
test("режим переключается single → list → single", () => { let mode = selectAddMode("single", "list"); assert.equal(mode, "list"); mode = selectAddMode(mode, "single"); assert.equal(mode, "single"); });
test("select и форма используют единое состояние mode", () => { const source = readFileSync(new URL("../src/app/sets/demo/add/page.tsx", import.meta.url), "utf8"); assert.match(source, /const \[mode, setMode\] = useState<AddMode>\("single"\)/); assert.match(source, /value=\{mode\}[\s\S]*?setMode\(event\.currentTarget\.value as AddMode\)/); assert.match(source, /\{mode === "single" \? <div[\s\S]*?<input[\s\S]*?: <section[\s\S]*?<textarea/); assert.doesNotMatch(source, /useEffect[\s\S]*?setMode\("single"\)/); assert.doesNotMatch(source, /current-add-mode|Текущий режим/); });
