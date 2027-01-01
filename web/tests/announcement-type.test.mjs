import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyType } from '../scripts/lib/announcement-type.mjs';

test('classifies explicit scholarly notices independently from general news', () => {
  const cases = [
    ['Correction: A study', 'Correction'],
    ['Corrigendum: A study', 'Correction'],
    ['Erratum to A study', 'Correction'],
    ['Retraction Notice: A study of open science', 'Retraction'],
    ['[Retraction] A study', 'Retraction'],
    ['Notice of Retraction for A study', 'Retraction'],
    ['Expression of Concern: A study', 'Expression of concern'],
    ['[Publisher Notice] DOI Registration Arrangements', 'Notice'],
    ['Call for Papers: Research on retraction', 'Call for papers'],
    ['Policy update on correction and retraction notices', 'Update'],
    ['Launching a new journal', 'Notice'],
    ['Recruiting editorial board members', 'Recruitment'],
    ['Editorial policy update', 'Update'],
  ];
  for (const [title, expected] of cases) assert.equal(classifyType(title), expected, title);
});
