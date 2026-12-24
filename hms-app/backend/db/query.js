const OracleDB = require("oracledb");
const { getConnection } = require("../config/db");

const executeQuery = async (sql, binds=[], options={}) => {
    let connection;
    try {
        connection = await getConnection();

        const result = await connection.execute(
            sql,
            binds,
            {
                outFormat: OracleDB.OUT_FORMAT_OBJECT,
                ...options
            }
        )
        return result;
    } catch (error) {
        console.error("Database Querey Error", error.message);
        throw error;
    }finally{
        if(connection){
            await connection.close();
        }
    }

}

module.exports = { executeQuery }