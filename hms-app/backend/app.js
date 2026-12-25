const express = require("express");
import routes from './routes/index.js';

const app = express();
app.use(express.json());

app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        success:"true",
        message:"HMS API IS RUNNING"
    })
});


app.use('/api/v1', routes);

module.exports = app;

