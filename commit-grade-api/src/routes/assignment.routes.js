const express = require('express');
const router = express.Router();
const { getAssignments, getAssignmentProblems } = require('../controllers/assignment.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/', protect, getAssignments);
router.get('/:assignmentId/problems', protect, getAssignmentProblems);

module.exports = router;
