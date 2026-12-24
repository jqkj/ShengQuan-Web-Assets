#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILES = [
  'index.html',
  'topics/style.css',
  'versions/versions.css',
];

function extractTokens(relPath) {
  const raw = fs.readFileSync(path.join(root, relPath), 'utf8');
  const startMarker = '/* sq-a11y-tokens:start */';
  const endMarker = '/* sq-a11y-tokens:end */';
  const start = raw.indexOf(startMarker);
  const end = raw.indexOf(endMarker);
  assert.ok(start >= 0 && end > start, `Missing canonical --sq-* token block in ${relPath}`);
  const block = raw.slice(start + startMarker.length, end);
  const tokens = {};
  for (const match of block.matchAll(/(--sq-[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    tokens[match[1]] = match[2].toLowerCase();
  }
  assert.ok(Object.keys(tokens).length >= 20, `Expected at least 20 --sq-* tokens in ${relPath}`);
  return tokens;
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const tokenSets = FILES.map((file) => ({file, tokens: extractTokens(file)}));
const canonical = tokenSets[0].tokens;
const canonicalKeys = Object.keys(canonical).sort();

for (const {file, tokens} of tokenSets.slice(1)) {
  const keys = Object.keys(tokens).sort();
  assert.deepEqual(keys, canonicalKeys, `Token key mismatch between ${FILES[0]} and ${file}`);
  for (const key of canonicalKeys) {
    assert.equal(
      tokens[key],
      canonical[key],
      `Token value mismatch for ${key}: ${FILES[0]}=${canonical[key]} vs ${file}=${tokens[key]}`
    );
  }
}

const lightSurfaces = [
  '--sq-surface-paper',
  '--sq-surface-canvas',
  '--sq-surface-card',
  '--sq-surface-subtle',
  '--sq-surface-tint',
  '--sq-surface-warm',
];
const darkSurfaces = [
  '--sq-surface-navy',
  '--sq-surface-deep',
];

const lightTextTokens = [
  '--sq-ink',
  '--sq-ink-secondary',
  '--sq-ink-muted',
  '--sq-link',
  '--sq-link-hover',
  '--sq-gold-ink',
];
const darkTextTokens = [
  '--sq-on-dark',
  '--sq-on-dark-muted',
  '--sq-on-dark-gold',
];
const lightNonTextTokens = [
  '--sq-border-control',
  '--sq-border-control-strong',
  '--sq-focus-ring',
  '--sq-gold-accent',
  '--sq-icon-muted',
];
const darkNonTextTokens = [
  '--sq-border-on-dark',
  '--sq-focus-ring-dark',
  '--sq-on-dark-gold',
];

let checkedPairs = 0;
let minTextRatio = Infinity;
let minNonTextRatio = Infinity;

function checkPairs(fgList, bgList, minRatio, kind) {
  for (const fg of fgList) {
    for (const bg of bgList) {
      const ratio = contrastRatio(canonical[fg], canonical[bg]);
      checkedPairs++;
      if (kind === 'text') minTextRatio = Math.min(minTextRatio, ratio);
      else minNonTextRatio = Math.min(minNonTextRatio, ratio);
      assert.ok(
        ratio >= minRatio,
        `WCAG contrast failure (${kind}): ${fg} (${canonical[fg]}) on ${bg} (${canonical[bg]}) = ${ratio.toFixed(2)}:1 < ${minRatio}:1`
      );
    }
  }
}

checkPairs(lightTextTokens, lightSurfaces, 4.5, 'text');
checkPairs(darkTextTokens, darkSurfaces, 4.5, 'text');
checkPairs(lightNonTextTokens, lightSurfaces, 3.0, 'non-text');
checkPairs(darkNonTextTokens, darkSurfaces, 3.0, 'non-text');

console.log(
  `PASS A11y Tokens: ${canonicalKeys.length} shared --sq-* tokens identical across ${FILES.length} files; ` +
  `${checkedPairs} WCAG pairs verified (min text ${minTextRatio.toFixed(2)}:1 >= 4.5:1, min non-text ${minNonTextRatio.toFixed(2)}:1 >= 3.0:1)`
);
