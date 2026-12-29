const patientServices = require('../services/patient.service');

const getAllPatients = async (req, res, next) => {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        if (
            !Number.isInteger(page) || page < 1 ||
            !Number.isInteger(limit) || limit < 1 || limit > 100
        ) {
            const err = new Error("Invalid Pagination Parameter");
            err.statusCode = 400;
            throw err;
        }
        const result = await patientServices.getAllPatient(page, limit);

        res.status(200).json({
            success: true,
            message: "Patients Rerieved SuccessFully",
            data: result.patients,
            pagination: result.pagination
        });
    } catch (error) {
        console.error(error);
        next(error);
    }
}

const getPatient = async (req, res, next) => {
    try {
        const result = await patientServices.getPatient(req.params.id);

        if (!result.patient) {
            return res.status(404).json({
                success: false,
                message: "Patient Does not Exist"
            });
        }
        res.status(200).json({
            success: true,
            message: "Patient Retrieved SuccessFully",
            data: result.patient
        })
    } catch (error) {
        next(error)
    }
}

const searchPatient = async (req, res, next) => {
    try {
        const name = req.query.name;
        const page = req.query.page === undefined ? 1 : Number(req.query.page);
        const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

        const result = await patientServices.searchPatient(name, page, limit);

        if (result.patient.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No Patient Found",
                data: []
            });
        }
        res.status(200).json({
            success: true,
            message: "Patient Retrieved SuccessFully",
            data: result.patient,
            pagination: result.pagination
        })
    } catch (error) {
        next(error)
    }
}

const registerPatient = async (req, res, next) => {
    try {

        const result = await patientServices.addPatient(req.body);

        res.status(201).json({
            success: true,
            message: "Patient added Successfully",
            data: result.patient
        })
    } catch (error) {
        console.error("Controller error:", error);
        next(error)
    }
}

const updatePatient = async (req, res, next) => {
    try {
        const { id } = req.validated.params;
        const patientData = req.validated.body;

        const result = await patientServices.updatePatient(id, patientData);

        if (!result.patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Patient updated successfully",
            data: result.patient
        });

    } catch (error) {
        next(error);
    }   

}
module.exports = {
    getAllPatients,
    getPatient,
    searchPatient,
    registerPatient,
    updatePatient
}