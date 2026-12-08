import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");

test("PDFは英語名で置かれ、トップページのリンク先と一致する", () => {
  assert.ok(existsSync(new URL("../public/images/pet-memorial-crowdfunding.pdf", import.meta.url)));
  assert.equal(page.match(/href="\/images\/pet-memorial-crowdfunding\.pdf"/g)?.length, 2);
  assert.ok(!page.includes("グラウンドファンディングのご案内.pdf"));
});

test("見出しと画像の代替テキストはクラウドファンディング表記", () => {
  assert.ok(page.includes("ペット合同墓建立のためのクラウドファンディングのご案内\n"));
  assert.ok(page.includes('alt="ペット合同墓建立のためのクラウドファンディングのご案内"'));
});
