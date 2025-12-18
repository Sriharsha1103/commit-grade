// Utility functions for interacting with GitHub API

const verifySignature = (req) => {
  // TODO: Implement GitHub webhook signature verification
  // const signature = req.headers['x-hub-signature-256'];
  // ... verification logic using process.env.GITHUB_WEBHOOK_SECRET
  return true; // Placeholder
};

module.exports = { verifySignature };
