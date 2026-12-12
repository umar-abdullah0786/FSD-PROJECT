/**
 * Rule-based complaint classifier. This is keyword matching, not machine learning.
 *
 * Each category has "strong" keywords (2 points) that point clearly to it and
 * "weak" keywords (1 point) that are common in everyday language. A suggestion
 * needs at least MIN_SCORE points and a single clear winner; otherwise the
 * complaint goes to Manual Review.
 */
export const MIN_SCORE = 2;

export const RULES = {
  IT: {
    department: 'IT Support',
    strong: ['wifi', 'internet', 'computer', 'password', 'network', 'printer', 'software'],
    weak: ['login', 'portal'],
  },
  Hostel: {
    department: 'Hostel Management',
    strong: ['hostel', 'warden', 'mess', 'accommodation', 'washroom'],
    weak: ['room', 'water'],
  },
  Transport: {
    department: 'Transport Office',
    strong: ['bus', 'driver', 'transport', 'vehicle', 'pickup'],
    weak: ['route', 'drop'],
  },
  Accounts: {
    department: 'Accounts Office',
    strong: ['fee', 'payment', 'challan', 'scholarship', 'refund', 'dues', 'billing'],
    weak: [],
  },
  Academic: {
    department: 'Academic Office',
    strong: ['teacher', 'lecture', 'marks', 'attendance', 'timetable', 'course', 'examination', 'exam'],
    weak: ['result'],
  },
  Maintenance: {
    department: 'Maintenance Office',
    strong: ['electricity', 'fan', 'furniture', 'repair', 'plumbing', 'maintenance'],
    weak: ['light', 'classroom'],
  },
  Security: {
    department: 'Security Office',
    strong: ['security', 'theft', 'stolen', 'harassment', 'unsafe', 'guard', 'suspicious'],
    weak: ['lost'],
  },
};

export function normalizeText(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/wi[\s-]+fi/g, 'wifi')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Whole-word match that also accepts simple plurals ("fees", "buses").
// "room" therefore does not match "classroom" or "washroom".
const containsWord = (text, word) => new RegExp(`\\b${word}(s|es)?\\b`).test(text);

export function classifyComplaint(...parts) {
  const text = normalizeText(parts.filter(Boolean).join(' '));

  const scores = Object.entries(RULES)
    .map(([category, rule]) => {
      const strong = rule.strong.filter((word) => containsWord(text, word));
      const weak = rule.weak.filter((word) => containsWord(text, word));
      return { category, score: strong.length * 2 + weak.length, keywords: [...strong, ...weak] };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const manualReview = (explanation, keywords = []) => ({
    category: null,
    department: null,
    needsReview: true,
    matchedKeywords: keywords,
    scores,
    explanation,
  });

  if (scores.length === 0) {
    return manualReview('No category keywords were found, so an administrator will review this complaint.');
  }

  const [top, second] = scores;
  if (second && second.score === top.score) {
    const tied = scores.filter((entry) => entry.score === top.score);
    return manualReview(
      `The wording matches ${tied.map((t) => t.category).join(' and ')} equally, so an administrator will decide.`,
      tied.flatMap((t) => t.keywords),
    );
  }
  if (top.score < MIN_SCORE) {
    return manualReview(
      `Only a general word (${top.keywords.join(', ')}) matched, which is not enough evidence for a category.`,
      top.keywords,
    );
  }

  const { department } = RULES[top.category];
  return {
    category: top.category,
    department,
    needsReview: false,
    matchedKeywords: top.keywords,
    scores,
    explanation: `Suggested ${top.category} (${department}) because the complaint mentions: ${top.keywords.join(', ')}.`,
  };
}
