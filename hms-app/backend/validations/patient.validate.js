const Joi = require('joi');

const patientSchema = Joi.object({
    Patient_Name: Joi.string().trim().min(3).max(100).required(),
    Gender: Joi.string().max(10).optional(),
    DOB: Joi.string().isoDate().optional(),
    Phone: Joi.string().max(15).optional(),
    Address: Joi.string().max(200).optional(),
    Blood_Group: Joi.string().max(5).optional(),
    Status: Joi.string().max(20).optional()
});

module.exports = {
    patientSchema
}