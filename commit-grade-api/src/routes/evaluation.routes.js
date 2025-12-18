const express = require('express');
const router = express.Router();
const { runEvaluation } = require('../controllers/evaluation.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/run', protect, runEvaluation);

module.exports = router;
