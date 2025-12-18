// @desc    Run evaluation manually
// @route   POST /api/evaluation/run
// @access  Private
const runEvaluation = async (req, res) => {
  const { submissionId } = req.body;
  // TODO: Trigger evaluation logic (sandbox, docker, etc.)
  res.status(200).json({ message: `Evaluation triggered for submission ${submissionId}` });
};

module.exports = { runEvaluation };
