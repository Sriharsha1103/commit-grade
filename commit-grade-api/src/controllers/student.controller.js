// @desc    Get student dashboard data
// @route   GET /api/student/dashboard
// @access  Private (Student)
const getDashboard = async (req, res) => {
  // TODO: Fetch student progress, recent submissions, etc.
  res.status(200).json({ message: 'Student dashboard data' });
};

// @desc    Get student submissions
// @route   GET /api/student/submissions
// @access  Private (Student)
const getSubmissions = async (req, res) => {
  // TODO: Fetch submissions for the logged-in student
  res.status(200).json({ message: 'List of student submissions' });
};

module.exports = { getDashboard, getSubmissions };
