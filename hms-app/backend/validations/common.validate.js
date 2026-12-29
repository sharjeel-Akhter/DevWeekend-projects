const Joi = require('joi');

const paramsSchema = Joi.object({
    id: Joi.number().integer().positive().required()
})

const paginationSchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
})

module.exports = {
    paramsSchema,
    paginationSchema
}