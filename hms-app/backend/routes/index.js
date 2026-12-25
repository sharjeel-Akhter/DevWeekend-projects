const { Router }  =  require('express')
const patientRoutes = require('./patient.routes')

const routes = Router();

routes.use('/patient', patientRoutes);


module.exports =  routes;