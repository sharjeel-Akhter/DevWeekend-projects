const OracleDB = require("oracledb");

const dbconfig = {
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    connectString:process.env.DB_CONNECT_STRING,
    poolMin:1,
    poolMax:5,
    poolIncrement:1
}

let pool;

const connectDB = async () => {
    try {
        pool = await OracleDB.createPool(dbconfig);
        console.log("Database connected Successfully");
    } catch (error) {
        console.log("Database cannot connected", error.message);
        throw error;
    }
};

const getConnection = async () => {
    if(!pool){
        throw new Error("Database Pool is not Initialized");
    }
    return await pool.getConnection();
}

module.exports = { connectDB, getConnection}