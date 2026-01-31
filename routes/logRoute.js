const express = require('express');
const router = express.Router();
const logController = require('../controllers/logs');

// Clean and readable: Just a path and a function call
router.post('/', logController.createLog);

module.exports = router;