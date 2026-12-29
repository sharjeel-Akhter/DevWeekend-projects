const { autoCommit } = require("oracledb");
const oracleDB = require("oracledb");
const { executeQuery } = require("../db/query");



const getAllPatient = async (page, limit) => {
    const offset = (page - 1) * limit;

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

    return {
        patients: patients.rows,
        pagination: {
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

    const patient = await executeQuery(patientQuery, { id });

    return {
        patient: patient.rows[0] || null
    }
}

const searchPatient = async (name, page, limit) => {
    const searchTerm = `%${name}%`;
    const offset = (page - 1) * limit;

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

    return {
        patient: patient.rows,
        pagination: {
            page,
            limit,
            totalRecords,
            totalPages: Math.ceil(totalRecords / limit)
        }
    }
}

const addPatient = async (data) => {

    try {
        const { Patient_Name, Gender, DOB, Phone, Address, Blood_Group, Status } = data;

        const patientQuery = `
        insert into patient
        (
        Patient_Name,
        Gender,
        DOB,
        Phone,
        Address,
        Blood_Group,
        Status
        )
        values(
        :patient_Name,
        :Gender,
        To_DATE(:DOB, 'YYYY-MM-DD'),
        :Phone,
        :Address,
        :Blood_Group,
        :Status
        )
        RETURNING Patient_ID INTO :Patient_ID
        `;

        const result = await executeQuery(patientQuery,
            {
                Patient_Name, Gender, DOB, Phone, Address, Blood_Group, Status,
                Patient_ID: {
                    dir: oracleDB.BIND_OUT,
                    type: oracleDB.NUMBER
                }
            },
            { autoCommit: true }
        );

        const Patient_ID = result.outBinds.Patient_ID[0];
        const patient = await executeQuery(`select * from patient where patient_id = :Patient_ID`, { Patient_ID });

        return {
            patient: patient.rows[0]
        }
    } catch (error) {
        console.error("SERVICE ERROR:", error);
        throw error;
    }
}

const updatePatient = async (id, data) => {

    const updateQuery = `
    UPDATE PATIENT
    SET
        Patient_Name = :Patient_Name,
        Gender = :Gender,
        DOB = :DOB,
        Phone = :Phone,
        Address = :Address,
        Blood_Group = :Blood_Group,
        Status = :Status
    WHERE Patient_ID = :Patient_ID
    `;

    const result = await executeQuery(updateQuery, {...data, DOB: new Date(data.DOB), Patient_ID: id }, {autoCommit: true });
    console.log(result) // Comment Remove Must later
     if(result.rowsAffected === 0){
        return{
            patient:null
        }
    }


    const updatedPatient = await executeQuery(
    `SELECT * FROM PATIENT WHERE Patient_ID = :Patient_ID`,
    { Patient_ID: id }
    );
    console.log(updatePatient) // Comment Remove must
    return { patient: updatedPatient.rows[0] };


}
module.exports = {
    getAllPatient,
    getPatient,
    searchPatient,
    addPatient,
    updatePatient
};