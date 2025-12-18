// @desc    Get all assignments
// @route   GET /api/assignments
// @access  Private
const getAssignments = async (req, res) => {
  // TODO: Fetch all assignments
  res.status(200).json({ message: 'List of assignments' });
};

// @desc    Get problems for an assignment
// @route   GET /api/assignments/:assignmentId/problems
// @access  Private
const getAssignmentProblems = async (req, res) => {
  const { assignmentId } = req.params;
  // TODO: Fetch problems linked to assignmentId
  res.status(200).json({ message: `Problems for assignment ${assignmentId}` });
};

module.exports = { getAssignments, getAssignmentProblems };
