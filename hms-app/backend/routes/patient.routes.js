const { Router }  =  require('express');
const patientController = require('../controller/patient.controller');
const validate  = require('../middleware/validate.middleware');
const { patientSchema } = require('../validations/patient.validate');

const router = Router();

router.get('/search', patientController.searchPatient);
router.get('/:id', patientController.getPatient);
router.get('/', patientController.getAllPatients);
router.post('/', validate(patientSchema, 'body'), patientController.registerPatient);

module.exports =  router;