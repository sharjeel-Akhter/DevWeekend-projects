require("dotenv").config({ quiet: true })
const app = require('./app');
const { connectDB } = require("./config/db");
const PORT = process.env.SERVER_PORT || 5000


const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`server is listening on ${PORT}`)
        });

    } catch (error) {
        console.error("Server Connection Failed", error.message);
        process.exit(1);
    }
};

startServer();