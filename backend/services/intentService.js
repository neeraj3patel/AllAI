function detectIntent(input) {
  // Simple keyword-based intent detection (replace with ML if needed)
  if (/prompt|generate/i.test(input)) return 'PROMPT';
  return 'QUESTION';
}
module.exports = { detectIntent };
