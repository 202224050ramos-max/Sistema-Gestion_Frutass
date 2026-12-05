const express = require('express');
const router = express.Router();
const control = require('../control/ventas.control');
const decodeToken = require('../Middleware/decodeToken');
router.post('/alta', decodeToken, control.alta);
router.get('/buscar', decodeToken, control.buscar);
module.exports = router;