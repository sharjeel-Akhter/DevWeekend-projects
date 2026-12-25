const { Router }  =  require('express');
const patientController = require('../controller/patient.controller');
const router = Router();

router.get('/', patientController.getAllPatients);

module.exports =  router;