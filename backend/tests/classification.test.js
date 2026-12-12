import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyComplaint, normalizeText, RULES } from '../src/services/classificationService.js';

test('normalises case, punctuation and "Wi-Fi"', () => {
  assert.equal(normalizeText('  The Wi-Fi, is DOWN!! '), 'the wifi is down');
});

test('classifies one example for each required category', () => {
  const examples = {
    IT: 'The internet and printer are not working',
    Hostel: 'The hostel warden never answers',
    Transport: 'The bus driver skipped our stop',
    Accounts: 'My fee challan is wrong',
    Academic: 'My attendance and marks are missing',
    Maintenance: 'The fan needs repair',
    Security: 'There was a theft near the guard post',
  };
  for (const [category, sentence] of Object.entries(examples)) {
    const result = classifyComplaint(sentence);
    assert.equal(result.category, category, sentence);
    assert.equal(result.department, RULES[category].department);
    assert.ok(result.matchedKeywords.length > 0);
  }
});

test('sends unmatched text to manual review', () => {
  const result = classifyComplaint('Something strange happened yesterday');
  assert.equal(result.category, null);
  assert.equal(result.needsReview, true);
});

test('sends ties to manual review', () => {
  const result = classifyComplaint('The bus fee');
  assert.equal(result.needsReview, true);
  assert.match(result.explanation, /equally/);
});

test('does not force a category from one general word', () => {
  assert.equal(classifyComplaint('I want a bigger room').needsReview, true);
});

test('matches whole words and plurals only', () => {
  assert.deepEqual(classifyComplaint('buses').matchedKeywords, ['bus']);
  assert.equal(classifyComplaint('coffee business').matchedKeywords.length, 0);
});
