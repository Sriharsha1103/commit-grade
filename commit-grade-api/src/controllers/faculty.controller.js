// @desc    Get all students
// @route   GET /api/faculty/students
// @access  Private (Faculty)
const getStudents = async (req, res) => {
  // TODO: Fetch all users with role STUDENT
  res.status(200).json({ message: 'List of all students' });
};

// @desc    Get specific student progress
// @route   GET /api/faculty/students/:studentId/progress
// @access  Private (Faculty)
const getStudentProgress = async (req, res) => {
  const { studentId } = req.params;
  // TODO: Fetch detailed progress for studentId
  res.status(200).json({ message: `Progress for student ${studentId}` });
};

// @desc    Override evaluation result
// @route   POST /api/faculty/evaluations/override
// @access  Private (Faculty)
const overrideEvaluation = async (req, res) => {
  const { evaluationId, status, reason } = req.body;
  // TODO: Update evaluation status and log override
  res.status(200).json({ message: `Evaluation ${evaluationId} overridden to ${status}` });
};

module.exports = { getStudents, getStudentProgress, overrideEvaluation };
