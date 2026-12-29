const doctorService = require('../services/doctor.service')

const getAllDoctors = async (req, res, next) => {

    try {

        const { page, limit } = req.validated.query;

        const result = await doctorService.getAllDoctors(page, limit);

        res.status(200).json({
            success: true,
            message: "Doctors Rerieved SuccessFully",
            data: result.doctors,
            pagination: {
                page: result.page,
                limit: result.limit,
                totalRecords: result.TotalRecords,
                totalPages: result.totalPages
            }
        });
    } catch (error) {
        console.error(error);
        next(error);
    }
}

const getDoctor = async (req, res, next) => {
    
    try {
        
        const { id } = req.validated.params;

        const result = await doctorService.getDoctor(id);

        if(!result.doctor){
            return res.status(404).json({
            success: false,
            message: "Doctor Does not Exist"
            });
        }

        res.status(200).json({
            success: true,
            message: "Doctor Retrieved SuccessFully",
            data: result.doctor
        })

    } catch (error) {
        next(error)
    }
}

module.exports = {
    getAllDoctors,
    getDoctor
}