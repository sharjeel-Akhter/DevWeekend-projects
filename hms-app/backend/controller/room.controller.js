const roomServices = require('../services/room.services');


const getAllRooms = async (req, res, next) => {
    try {
        const { page, limit } = req.validated.query;

        const result = await roomServices.getAllRooms(page, limit);

        return res.status(200).json({
            success: true,
            message: "Rooms fetched successfully",
            data: result.rooms,
            pagination: result.pagination
        });

    } catch (error) {
        next(error);
    }
};


const getRoomById = async (req, res, next) => {
    try {
        const { id } = req.validated.params;

        const result = await roomServices.getRoomById(id);

        if (!result.room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Room fetched successfully",
            data: result.room
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getAllRooms,
    getRoomById
};