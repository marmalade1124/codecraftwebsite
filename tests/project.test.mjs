import assert from 'node:assert/strict';
import { buildInquiryUrl } from '../project.mjs';

const base = 'https://codecraft-workspace.vercel.app/inquiry?source=CC-10';
const url = new URL(buildInquiryUrl(base, 'software', ['prototype', 'support']));
assert.equal(url.origin + url.pathname, 'https://codecraft-workspace.vercel.app/inquiry');
assert.equal(url.searchParams.get('source'), 'CC-10');
assert.equal(url.searchParams.get('project'), 'software');
assert.deepEqual(url.searchParams.getAll('extra'), ['prototype', 'support']);
assert.deepEqual([...new URL(buildInquiryUrl(base, 'design', [])).searchParams.keys()], ['source', 'project']);
console.log('PASS: inquiry handoff carries source, project and selected extras');
