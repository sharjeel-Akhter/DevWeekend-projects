const { executeQuery } = require('../db/query');

const getAllMedicines = async (page, limit) => {
    try {
        const offset = (page - 1) * limit;

        const medicineQuery = `
            SELECT *
            FROM MEDICINE
            ORDER BY MEDICINE_ID
            OFFSET :offset ROWS
            FETCH NEXT :limit ROWS ONLY
        `;

        const countQuery = `
            SELECT COUNT(*) AS TOTAL_RECORDS
            FROM MEDICINE
        `;

        const medicines = await executeQuery(medicineQuery, {
            offset,
            limit
        });

        const count = await executeQuery(countQuery);

        const TotalRecords = count.rows[0].TOTAL_RECORDS;

        return {
            medicines: medicines.rows,
            pagination: {
                page,
                limit,
                TotalRecords,
                totalPages: Math.ceil(TotalRecords / limit)
            }
        };

    } catch (error) {
        console.error("GET ALL MEDICINES ERROR:", error);
        throw error;
    }
};

const getMedicine = async (id) => {
    const medicineQuery = `
        select * from Medicine
        where Medicine_ID =  :id 
    `;

    const medicine = await executeQuery(medicineQuery, { id });

    return {
        medicine: medicine.rows[0] || null
    }
}

module.exports = { 
    getAllMedicines,
    getMedicine
 };