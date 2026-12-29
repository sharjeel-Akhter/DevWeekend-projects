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

const paramsSchema = Joi.object({
    id: Joi.number().integer().positive().required()
})

const paginationSchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
})

const searchQuerySchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
})


module.exports = {
    patientSchema,
    paramsSchema,
    searchQuerySchema,
    paginationSchema
}