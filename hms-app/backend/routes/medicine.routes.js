const { Router }  =  require('express');
const { getAllMedicines, getMedicine } = require('../controller/medicine.controller');
const validator = require('../middleware/validate.middleware');
const { paginationSchema, paramsSchema } = require('../validations/common.validate');


const router = Router();


router.get('/', validator(paginationSchema, 'query'),  getAllMedicines);
router.get('/:id', validator(paramsSchema, 'params'), getMedicine);


module.exports = router;