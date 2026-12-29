const { executeQuery } = require('../db/query');

const getAllRooms = async (page, limit) => {
    try {
        const offset = (page - 1) * limit;

        const roomQuery = `
            SELECT *
            FROM ROOM
            ORDER BY ROOM_ID
            OFFSET :offset ROWS
            FETCH NEXT :limit ROWS ONLY
        `;

        const countQuery = `
            SELECT COUNT(*) AS TOTAL_RECORDS
            FROM ROOM
        `;

        const rooms = await executeQuery(roomQuery, {
            offset,
            limit
        });

        const count = await executeQuery(countQuery);

        const totalRecords = count.rows[0].TOTAL_RECORDS;

        return {
            rooms: rooms.rows,
            pagination: {
                page,
                limit,
                totalRecords,
                totalPages: Math.ceil(totalRecords / limit)
            }
        };

    } catch (error) {
        console.error("GET ALL ROOMS ERROR:", error);
        throw error;
    }
};


const getRoomById = async (id) => {
    try {
        const roomQuery = `
            SELECT *
            FROM ROOM
            WHERE ROOM_ID = :id
        `;

        const result = await executeQuery(roomQuery, { id });

        return {
            room: result.rows[0] || null
        };

    } catch (error) {
        console.error("GET ROOM BY ID ERROR:", error);
        throw error;
    }
};

module.exports = {
    getAllRooms,
    getRoomById
};