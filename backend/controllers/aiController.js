const { detectIntent } = require('../services/intentService');
const { enhancePrompt } = require('../services/promptService');
const { orchestrate } = require('../services/aiOrchestrator');
const db = require('../firebase');

exports.handleQuery = async (req, res) => {
  const { input } = req.body;
  const userId = req.auth.userId;
  const intent = detectIntent(input);

  if (intent === 'PROMPT') {
    return res.json({ redirect: '/prompt-generator' });
  }

  const enhancedPrompt = enhancePrompt(input);
  const aiResponses = await orchestrate(enhancedPrompt);

  // Save to Firestore
  const historyRef = db.collection('histories').doc();
  await historyRef.set({
    userId,
    input,
    enhancedPrompt,
    aiResponses,
    createdAt: new Date(),
  });

  res.json({ input, enhancedPrompt, aiResponses, historyId: historyRef.id });
};
