const express = require('express');
const path = require('path');

const app = express();

const PORT = 3000;

// Serve frontend files
app.use(express.static(path.join(__dirname, '../public')));

// Start server only when running this file directly
if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Application running on port ${PORT}`);
    });
}

// Export application for testing
module.exports = app;
