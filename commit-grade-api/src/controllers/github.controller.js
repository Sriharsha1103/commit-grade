const { verifySignature } = require('../utils/github.util');

// @desc    Handle GitHub Webhook
// @route   POST /api/github/webhook
// @access  Public (Verified by Signature)
const handleWebhook = async (req, res) => {
  if (!verifySignature(req)) {
    return res.status(401).json({ message: 'Invalid signature' });
  }

  const event = req.headers['x-github-event'];
  const payload = req.body;

  if (event === 'push') {
    // TODO: Process push event
    // 1. Identify user by repo URL or sender
    // 2. Create Submission record
    // 3. Trigger Evaluation
    console.log('Received push event');
  }

  res.status(200).json({ message: 'Webhook received' });
};

module.exports = { handleWebhook };
