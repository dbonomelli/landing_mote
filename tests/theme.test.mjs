import { test } from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { normalizeTheme, themeInitializationScript, themeStorageKey } from "../lib/theme.ts";

test("only explicit light/dark preferences override the system theme", () => {
  assert.equal(normalizeTheme("light"), "light");
  assert.equal(normalizeTheme("dark"), "dark");
  for (const value of [null, undefined, "system", "", "invalid"]) {
    assert.equal(normalizeTheme(value), "system");
  }
});

test("saved light and dark choices are restored before hydration", () => {
  for (const preference of ["light", "dark"]) {
    const attributes = {};
    runInNewContext(themeInitializationScript, {
      window: { localStorage: { getItem(key) {
        assert.equal(key, themeStorageKey);
        return preference;
      } } },
      document: { documentElement: { setAttribute(key, value) {
        attributes[key] = value;
      } } },
    });
    assert.deepEqual(attributes, { "data-theme": preference });
  }
});

test("missing or invalid stored choices leave CSS system-theme detection intact", () => {
  for (const value of [null, "system", "invalid"]) {
    runInNewContext(themeInitializationScript, {
      window: { localStorage: { getItem: () => value } },
      document: { documentElement: { setAttribute() {
        assert.fail("A missing or invalid preference must not override the system");
      } } },
    });
  }
});

test("blocked storage does not throw or break the initial system theme", () => {
  assert.doesNotThrow(() => runInNewContext(themeInitializationScript, {
    window: { get localStorage() { throw new Error("Storage unavailable"); } },
  }));
});
