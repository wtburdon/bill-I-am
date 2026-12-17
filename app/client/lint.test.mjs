import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempDisposableSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("the client lint configuration catches React and accessibility errors in TSX", (t) => {
  const dir = mkdtempDisposableSync(join(tmpdir(), "react-lint-"));
  t.after(() => dir.remove());
  const file = join(dir.path, "Card.tsx");
  writeFileSync(file, `
    import { useEffect } from "react";
    export function Card({ title }: { title: string }) {
      if (title) useEffect(() => { document.title = title; }, []);
      return <img src="image.jpg" />;
    }
  `);

  const result = spawnSync(process.execPath, [
    "node_modules/oxlint/bin/oxlint", "--config", ".oxlintrc.json", "--format=json", file,
  ], { encoding: "utf8" });
  assert.equal(result.status, 1, result.stderr);
  const codes = JSON.parse(result.stdout).diagnostics.map(({ code }) => code);
  for (const code of ["react-hooks(rules-of-hooks)", "react-hooks(exhaustive-deps)", "jsx-a11y(alt-text)"]) {
    assert.ok(codes.includes(code), `Expected ${code} in ${result.stdout}`);
  }
});
