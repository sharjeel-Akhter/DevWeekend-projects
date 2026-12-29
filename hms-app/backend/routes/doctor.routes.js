const { Router }  =  require('express');
const { getAllDoctors, getDoctor} = require('../controller/doctor.controller');
const validator = require('../middleware/validate.middleware');
const { paginationSchema, paramsSchema } = require('../validations/common.validate');


const router = Router();

router.get('/', validator(paginationSchema, 'query'),  getAllDoctors);
router.get('/:id', validator(paramsSchema, 'params'), getDoctor);



module.exports = router;