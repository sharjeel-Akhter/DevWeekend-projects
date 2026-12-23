require("dotenv").config({quiet:true})
const app = require('./app');
const PORT = process.env.SERVER_PORT || 5000

app.listen(PORT, () => {console.log(`server is listening on ${PORT}`)});