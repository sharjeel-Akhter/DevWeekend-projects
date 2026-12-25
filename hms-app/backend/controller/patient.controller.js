const patientServices = require('../services/patient.service');

const getAllPatients = async (req, res, next) => {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        if(
            !Number.isInteger(page) || page < 1 ||
            !Number.isInteger(limit) || limit < 1 || limit > 100
        ){
            const err = new Error("Invalid Pagination Parameter");
            err.statusCode = 400;
            throw err; 
        }
        const result = await patientServices.getAllPatient(page, limit);

        res.status(200).json({
            success: true,
            message: "Patients Rerieved SuccessFully",
            data:result.patients,
            pagination:result.pagination
        });
    } catch (error) {
        console.error(error);
        next(error);
    }
}


module.exports = {
    getAllPatients
}