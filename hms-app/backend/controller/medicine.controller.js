const medicineServices = require('../services/medicine.service');

const getAllMedicines = async (req, res, next) => {
    try {
 
        const result = await medicineServices.getAllMedicines(page, limit);

        return res.status(200).json({
            success: true,
            message: "Medicines fetched successfully",
            data: result.medicines,
            pagination: result.pagination
        });

    } catch (error) {
        next(error);
    }
};

const getMedicine = async (req, res, next) => {
    
    try {
        
        const { id } = req.validated.params;

        const result = await medicineServices.getMedicine(id);

        if(!result.medicine){
            return res.status(404).json({
            success: false,
            message: "Medicine Does not Exist"
            });
        }

        res.status(200).json({
            success: true,
            message: "Medicine Retrieved SuccessFully",
            data: result.medicine
        })

    } catch (error) {
        next(error)
    }
}

module.exports = { 
    getAllMedicines,
    getMedicine
 };