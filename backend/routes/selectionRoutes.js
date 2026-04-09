const express = require('express');
const { saveSelection } = require('../controllers/selectionController');
const router = express.Router();

router.post('/', saveSelection);

module.exports = router;
