const express = require('express');
const router = express.Router();
const bankController = require('../controllers/bankController');

// GET /api/banks/:userId
router.get('/:userId', bankController.getBanks);
// POST /api/banks/:userId
router.post('/:userId', express.json(), bankController.addBank);

module.exports = router;
