const express = require("express");
const AllRoutes = require('./routes');
const errorHandler = require("./middleware/error.middleware");

const app = express();
app.use(express.json());

app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        success: "true",
        message: "HMS API IS RUNNING"
    })
});


app.use('/api/v1', AllRoutes);

app.use(errorHandler)

module.exports = app;

