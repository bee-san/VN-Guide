import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "bun:test";
import { expectedGeneratedFiles, REPO_ROOT } from "../tools/generate.mjs";

test("the standalone walkthrough stays out of the guide catalog and is linked from the landing page", async () => {
  const slug = "famicom-tantei-club-2";
  assert.ok(existsSync(join(REPO_ROOT, slug, "index.html")));
  for (const name of ["catalog.json", "guide.json", "manifest.json"])
    assert.equal(existsSync(join(REPO_ROOT, slug, name)), false, name);

  const expected = await expectedGeneratedFiles();
  assert.equal(expected.has(`${slug}/index.html`), false);
  assert.match(expected.get("index.html"), new RegExp(`href="\\./${slug}/"`));

  const page = await readFile(join(REPO_ROOT, slug, "index.html"), "utf8");
  assert.equal(page.match(/<details class="chapter"/g).length, 12);
  assert.doesNotMatch(page, /<details[^>]*\sopen/);
});
