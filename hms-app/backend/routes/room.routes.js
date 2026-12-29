const { Router } = require('express');
const validator = require('../middleware/validate.middleware');
const { paginationSchema, paramsSchema } = require('../validations/common.validate');
const { getAllRooms, getRoomById } = require('../controller/room.controller');

const router = Router();

router.get('/', validator(paginationSchema, 'query'), getAllRooms );
router.get('/:id', validator(paramsSchema, 'params'), getRoomById );

module.exports = router;