const { Router }  =  require('express');
const patientController = require('../controller/patient.controller');
const validate  = require('../middleware/validate.middleware');
const { patientSchema, paginationSchema, paramsSchema, searchQuerySchema } = require('../validations/patient.validate');

const router = Router();

router.get('/search', validate(searchQuerySchema, "query"), patientController.searchPatient);
router.get('/:id', validate(paramsSchema, "params"), patientController.getPatient);
router.get('/', validate(paginationSchema, "query"), patientController.getAllPatients);
router.post('/', validate(patientSchema, 'body'), patientController.registerPatient);
router.put('/:id', validate(paramsSchema, 'params'), validate(patientSchema, 'body'), patientController.updatePatient);

module.exports =  router;