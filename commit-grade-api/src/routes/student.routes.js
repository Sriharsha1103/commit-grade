const express = require('express');
const router = express.Router();
const { getDashboard, getSubmissions } = require('../controllers/student.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.get('/dashboard', protect, authorize('STUDENT'), getDashboard);
router.get('/submissions', protect, authorize('STUDENT'), getSubmissions);

module.exports = router;
