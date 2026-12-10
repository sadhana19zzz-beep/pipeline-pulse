

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "Pipeline Pulse",
        message: "Application is running successfully!",
        environment: process.env.NODE_ENV || "development",
        timestamp: new Date().toISOString()
    });
});

// Application information API
app.get("/api/info", (req, res) => {
    res.json({
        name: "Pipeline Pulse",
        version: "1.0.0",
        technology: ["Node.js", "Express", "Docker"],
        purpose: "Automated CI/CD deployment demonstration"
    });
});

// Start server
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Pipeline Pulse running on port ${PORT}`);
    });
}

module.exports = app;
