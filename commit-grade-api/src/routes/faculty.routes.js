const express = require('express');
const router = express.Router();
const { getStudents, getStudentProgress, overrideEvaluation } = require('../controllers/faculty.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.get('/students', protect, authorize('FACULTY'), getStudents);
router.get('/students/:studentId/progress', protect, authorize('FACULTY'), getStudentProgress);
router.post('/evaluations/override', protect, authorize('FACULTY'), overrideEvaluation);

module.exports = router;
