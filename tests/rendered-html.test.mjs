import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders Lei Li's academic homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="en">/i);
  assert.match(html, /<title>Lei Li \| Machine Learning Researcher<\/title>/i);
  assert.match(html, /PhD Candidate/);
  assert.match(html, /NOVA: A Tensor-Native GPU Codec/);
  assert.match(html, /Cleveland State University/);
  assert.match(html, /l\.li15@vikes\.csuohio\.edu/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
  assert.doesNotMatch(html, /11\/23\/1998|Female|\+1-234-275-4656/);
});

test("removes starter-only code and keeps accessible motion preferences", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /className="skip-link"/);
  assert.match(page, /aria-label="Primary navigation"/);
  assert.match(layout, /title: "Lei Li \| Machine Learning Researcher"/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(page, /codex-preview|SkeletonPreview|_sites-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview|_sites-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

test("ships a framework-free GitHub Pages entry point", async () => {
  const [index, noJekyll] = await Promise.all([
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../.nojekyll", import.meta.url), "utf8"),
  ]);

  assert.match(index, /<!doctype html>/i);
  assert.match(index, /<html lang="en">/i);
  assert.match(index, /<link rel="stylesheet" href="\.\/app\/globals\.css\?v=20260809-2"/i);
  assert.match(index, /<link rel="canonical" href="https:\/\/leili91\.github\.io\/"/i);
  assert.match(index, /<meta property="og:image" content="https:\/\/leili91\.github\.io\/og\.png">/i);
  assert.match(index, /id="research"/);
  assert.match(index, /id="publications"/);
  assert.match(index, /id="background"/);
  assert.match(index, /<img src="\/lei-li-profile\.jpg" alt="Lei Li" width="152" height="152" style="[^"]+">/);
  assert.match(index, /NOVA: A Tensor-Native GPU Codec/);
  assert.equal((index.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((index.match(/class="publication-item"/g) ?? []).length, 11);
  assert.equal((index.match(/class="publication-title-link"/g) ?? []).length, 8);
  assert.equal((index.match(/target="_blank" rel="noreferrer"/g) ?? []).length, 8);
  assert.match(index, /href="https:\/\/ojs\.aaai\.org\/index\.php\/AAAI\/article\/view\/34019"/);
  assert.match(index, /href="https:\/\/openaccess\.thecvf\.com\/content\/CVPR2026\/html\//);
  assert.match(index, /<p class="publication-venue">HPCA2027<\/p>/);
  assert.match(index, /<p class="publication-venue">AAAI2027<\/p>/);
  assert.match(index, /<p class="publication-venue">TCSVT2026<\/p>/);
  assert.match(index, /<p class="publication-venue">CVPR2026<\/p>/);
  assert.match(index, /<p class="publication-venue">ACM MM2025<\/p>/);
  assert.match(index, /Adaptive Parameter Freezing and Sparse Upload for Efficient Federated Dynamic Sparse Training/);
  assert.match(index, /<p class="publication-venue">Pattern Recognition2027<\/p>/);
  assert.match(index, /<span class="publication-number" aria-hidden="true">03<\/span><span>Under review<\/span><span>First author<\/span>/);
  assert.doesNotMatch(index, /IEEE International Symposium on High-Performance Computer Architecture/);
  assert.doesNotMatch(index, /AAAI Conference on Artificial Intelligence/);
  assert.doesNotMatch(index, /Selected awards|Tools &amp; interests|Mount Tai/);
  assert.doesNotMatch(index, /Selected journal and conference work spanning/);
  assert.doesNotMatch(index, /PhD Candidate · Computer Science|I study efficient and adaptive machine learning/);
  assert.doesNotMatch(index, /<script|_next|vinext|react|codex-preview/i);
  assert.doesNotMatch(index, /11\/23\/1998|Female|\+1-234-275-4656/);
  assert.match(noJekyll, /GitHub Pages/);
});
