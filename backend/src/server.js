
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

// Start server only for local development
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export Express app for Vercel
module.exports = app;
