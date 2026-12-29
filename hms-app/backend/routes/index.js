const { Router }  =  require('express');
const patientRoutes = require('./patient.routes');
const doctorRoutes = require('./doctor.routes');
const medicineRoutes = require('./medicine.routes')
const roomRoutes = require('./room.routes');

const routes = Router();

routes.use('/patient', patientRoutes);
routes.use('/doctor', doctorRoutes);
routes.use('/medicine', medicineRoutes);
routes.use('/room', roomRoutes);


module.exports =  routes;