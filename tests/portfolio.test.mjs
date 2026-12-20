import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = path => readFileSync(path,'utf8');

test('every project appears exactly once in the topic browser and the CV', () => {
  const names = text => [...text.matchAll(/\bname:\s*['"]([^'"]+)['"]/g)].map(m=>m[1]).sort();
  const repos = names(read('src/config.ts').split('export const REPOSITORIES:')[1].split('];')[0]);
  const groups = names(read('src/data/research-domains.ts').split('export const RESEARCH_DOMAINS:')[1].split('export type DomainRepo')[0].replaceAll('"name":','name:'));
  assert.equal(repos.length,new Set(repos).size);
  assert.deepEqual(groups,repos);
  assert.match(read('src/pages/cv.astro'),/REPOSITORIES.map/);
  assert.ok(existsSync('public/Wangdi_CV_2026.pdf'));
});

test('BibTeX downloads escape special characters without altering the text', () => {
  const page = read('src/pages/publications/[slug].astro');
  assert.ok(page.includes(String.raw`.replace(/[&%_#]/g,'\\$&')`));
});

test('the footer links to the GitHub, Netlify and GitLab copies of the site', () => {
  const config = read('src/config.ts');
  for (const host of ['wangdiues.github.io', 'wangdiues.netlify.app', 'wangdiues-github-io-127c51.gitlab.io']) {
    assert.ok(config.includes(`href: "https://${host}/"`), host);
  }
  assert.match(read('src/components/Footer.astro'), /SITE_HOSTS\.map/);
});
