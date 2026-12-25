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

const getPatient = async (id) => {
    const patientQuery = `
    select * from patient
    where Patient_ID =  :id 
    `;

    const patient = await executeQuery(patientQuery, {id});
    
    return{
        patient:patient.rows[0] || null
    }
}

const searchPatient = async (name, page, limit) => {
    const searchTerm = `%${name}%`;
    const offset = ( page - 1 ) * limit;

    const patientQuery = `
    select * from patient
    where Upper(patient_Name) Like Upper(:searchTerm)
    order by patient_id
    Offset :offset Rows
    Fetch Next :limit Rows Only
    `;

    const countQuery = `
    select count(*) as TOTAL_RECORDS
    from patient
    where Upper(patient_name) Like Upper(:searchTerm)
    `;

    const patient = await executeQuery(patientQuery, {
        searchTerm,
        offset,
        limit
    });

    const count = await executeQuery(countQuery, {
        searchTerm,
    });

    const totalRecords = count.rows[0].TOTAL_RECORDS
    
    return{
        patient:patient.rows,
        pagination:{
            page,
            limit,
            totalRecords,
            totalPages:Math.ceil(totalRecords / limit)
        }
    }
}
module.exports = { 
    getAllPatient,
    getPatient,
    searchPatient
 };