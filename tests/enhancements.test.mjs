import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(path, 'utf8');

test('background clips are attached by script, never by the markup', () => {
  for (const path of ['src/components/VideoBackground.astro', 'src/components/sections/Hero.astro']) {
    const source = read(path);
    assert.match(source, /preload="none"/);
    assert.match(source, /data-sources=/);
    assert.doesNotMatch(source, /autoplay|<source/);
  }
  assert.match(read('src/components/VideoBackground.astro'), /initAmbientVideos\(\)/);
  const loader = read('src/lib/ambient-video.ts');
  for (const guard of [/prefers-reduced-motion/, /saveData/, /effectiveType/]) {
    assert.match(loader, guard);
  }
});

test('the publications and map pages mark their title as the h1', () => {
  for (const path of ['src/pages/publications/index.astro', 'src/pages/explore.astro']) {
    assert.match(read(path), /<SectionHeading\s+as="h1"/);
  }
});

test('the headline publication metric counts only published papers', () => {
  const metrics = read('src/components/sections/Metrics.astro');
  assert.match(metrics, /String\(published\), label: 'Peer-reviewed publications'/);
  assert.doesNotMatch(metrics, /String\(pubs\.length\)/);
});
