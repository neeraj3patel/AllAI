const db = require('../firebase');

exports.getHistory = async (req, res) => {
  const userId = req.auth.userId;
  const snapshot = await db
    .collection('histories')
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .get();

  const history = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  res.json({ history });
};
