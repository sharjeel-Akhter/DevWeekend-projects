const { autoCommit } = require("oracledb");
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

const addPatient = async (data) => {
    const {Patient_ID, Patient_Name, Gender, DOB, Phone, Address, Blood_Group, Registration_Date, Status} = data;

    const patientQuery = `
    insert into patient
    (
    Patient_Id,
    Patient_Name,
    Gender,
    DOB,
    Phone,
    Address,
    Blood_Group,
    Registration_Date,
    Status
    )
    values(
    :Patient_ID,
    :patient_Name,
    :Gender,
    To_DATE(:DOB, 'YYYY-MM-DD'),
    :Phone,
    :Address,
    :Blood_Group,
    To_DATE(:Registration_Date, 'YYYY-MM-DD'),
    :Status
    )`;

    await executeQuery(patientQuery,
        {Patient_ID, Patient_Name, Gender, DOB, Phone, Address, Blood_Group, Registration_Date, Status},
    {autoCommit:true}
);

    const patient = await executeQuery(`select * from patient where patient_id = :Patient_ID`, {Patient_ID} );

    return{
        patient:patient.rows[0]
    }
}
module.exports = { 
    getAllPatient,
    getPatient,
    searchPatient,
    addPatient
 };