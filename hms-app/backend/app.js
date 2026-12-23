const express = require("express");

const app = express();


app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        success:"true",
        message:"HMS API IS RUNNING"
    })
});

module.exports = app;

