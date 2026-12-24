const express = require("express");
const { executeQuery } = require("./db/query");
const app = express();


app.get('/api/v1/db-test', async (req, res) => {
    try {
        const result = await executeQuery(
            'SELECT Patient_ID, Patient_Name, Gender, Phone FROM PATIENT FETCH FIRST 5 ROWS ONLY'
        );

        res.status(200).json({
            success: true,
            message: 'Oracle query executed successfully',
            data: result.rows
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        success:"true",
        message:"HMS API IS RUNNING"
    })
});

module.exports = app;

