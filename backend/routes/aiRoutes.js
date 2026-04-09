const express = require('express');
const { handleQuery } = require('../controllers/aiController');
const router = express.Router();

router.post('/', handleQuery);

module.exports = router;
