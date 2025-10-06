const express = require('express');
const router = express.Router();
const controller = require('./controller');

router.post('/generate', controller.generateQRCode);

module.exports = router;
