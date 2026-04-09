const db = require('../firebase');

exports.saveSelection = async (req, res) => {
  const { historyId, selectedModel } = req.body;
  const userId = req.auth.userId;

  const historyRef = db.collection('histories').doc(historyId);
  await historyRef.update({ selectedModel });

  // Optionally, store selection in a separate collection
  await db.collection('selections').add({
    userId,
    historyId,
    selectedModel,
    selectedAt: new Date(),
  });

  res.json({ success: true });
};
