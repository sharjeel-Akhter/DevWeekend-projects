const { executeQuery } = require("../db/query");


const getAllPatient = async (page, limit) => {
    const offset = ( page - 1 ) * limit;
    
    const patientQuery = `
        Select * from patient
        order by patient_id
        Offset :offset Rows
        Fetch Next :limit Rows only 
    `;

    const countQuery = `
        select count(*) as TOTAL_RECORDS
        from patient
    `;

    const patients = await executeQuery(patientQuery, {
        offset,
        limit
    });

    const count = await executeQuery(countQuery);

    const TotalRecords = count.rows[0].TOTAL_RECORDS;

    return{
        patients:patients.rows,
        pagination:{
            page,
            limit,
            TotalRecords,
            totalPages: Math.ceil(TotalRecords / limit)
        }
    }
}

module.exports = { getAllPatient };