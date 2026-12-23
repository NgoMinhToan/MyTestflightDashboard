import test from "node:test";
import assert from "node:assert/strict";

import { normalizeThemeMode, resolveTheme } from "../src/settings.js";

test("explicit theme choices are kept and anything else follows the system", () => {
  assert.equal(normalizeThemeMode("light"), "light");
  assert.equal(normalizeThemeMode("dark"), "dark");
  assert.equal(normalizeThemeMode("system"), "system");
  assert.equal(normalizeThemeMode(null), "system");
  assert.equal(normalizeThemeMode("sepia"), "system");
});

test("only the system mode depends on the operating system", () => {
  assert.equal(resolveTheme("system", true), "dark");
  assert.equal(resolveTheme("system", false), "light");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
});
