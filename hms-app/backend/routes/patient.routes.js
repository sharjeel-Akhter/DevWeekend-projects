const { Router }  =  require('express');
const patientController = require('../controller/patient.controller');
const router = Router();

router.get('/search', patientController.searchPatient);
router.get('/:id', patientController.getPatient);
router.get('/', patientController.getAllPatients);
router.post('/', patientController.registerPatient);

module.exports =  router;