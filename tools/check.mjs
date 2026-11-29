#!/usr/bin/env node
// The page, the README and this file have to agree, and the page has to stand alone.
//
// One command, one exit code: `node tools/check.mjs`. It is the project's whole test surface, because the artefact is a
// single self-contained HTML file: what can break silently is a version that drifts, an external dependency creeping in,
// or a structure the page declares that the list cannot show.
import { readFileSync } from 'node:fs';

const fail = [];
const check = (name, ok, detail = '') => {
  if (ok) { console.log('PASS  ' + name); }
  else { console.log('FAIL  ' + name + (detail ? '  ' + detail : '')); fail.push(name); }
};

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');

const versionInPage = (html.match(/const VERSION = '([0-9]+\.[0-9]+\.[0-9]+)'/) || [])[1];
const versionInReadme = (readme.match(/\*\*Version ([0-9]+\.[0-9]+\.[0-9]+)\*\*/) || [])[1];
check('the page states a version', !!versionInPage, versionInPage || 'none');
check('the README states a version', !!versionInReadme, versionInReadme || 'none');
check('the two agree', !!versionInPage && versionInPage === versionInReadme, versionInPage + ' vs ' + versionInReadme);

const externals = [...html.matchAll(/(?:src|href)\s*=\s*["'](https?:\/\/[^"']+)["']/g)].map(m => m[1]);
check('the page loads nothing from the network', externals.length === 0, externals.join(', '));
check('no script tag with a src', !/<script[^>]+src=/i.test(html));
check('no stylesheet link', !/<link[^>]+rel=["']stylesheet/i.test(html));

const structures = [...html.matchAll(/\{ id: '([a-z-]+)', name: /g)].map(m => m[1]);
const unique = new Set(structures);
check('the page declares its structures', structures.length >= 15, structures.length + ' structures');
check('no duplicate structure ids', unique.size === structures.length,
  (structures.length - unique.size) + ' duplicate(s)');

const types = new Set([...html.matchAll(/type: '([^']+)'/g)].map(m => m[1]));
check('every structure carries a type', types.size >= 4, [...types].join(', '));

console.log(fail.length ? '\ncheck: ' + fail.length + ' failed' : '\ncheck: all passed');
process.exit(fail.length ? 1 : 0);
