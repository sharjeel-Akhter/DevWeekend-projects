const { executeQuery } = require('../db/query');

const getAllDoctors = async (page, limit) => {
    try {
        const offset = (page - 1) * limit;

        const doctorQuery = `
            SELECT *
            FROM DOCTOR
            ORDER BY DOCTOR_ID
            OFFSET :offset ROWS
            FETCH NEXT :limit ROWS ONLY
        `;

        const countQuery = `
            SELECT COUNT(*) AS TOTAL_RECORDS
            FROM DOCTOR
        `;

        const doctors = await executeQuery(doctorQuery, {
            offset,
            limit
        });

        const count = await executeQuery(countQuery);

        const TotalRecords = count.rows[0].TOTAL_RECORDS;

        const totalPages = Math.ceil(TotalRecords / limit);

        return {
            doctors: doctors.rows,
            total: count.rows[0].TOTAL,
            page,
            limit,
            TotalRecords,
            totalPages
        };

    } catch (error) {
        console.error("GET ALL DOCTORS ERROR:", error);
        throw error;
    }
};

const getDoctor = async (id) => {
    const doctorQuery = `
        select * from doctor
        where Doctor_ID =  :id 
    `;

    const doctor = await executeQuery(doctorQuery, { id });

    return {
        doctor: doctor.rows[0] || null
    }
}
module.exports = {
    getAllDoctors,
    getDoctor
}