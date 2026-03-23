const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');

// GET /api/wallet/:userId
router.get('/:userId', walletController.getBalance);
// POST /api/wallet/:userId/deposit
router.post('/:userId/deposit', express.json(), walletController.deposit);
// POST /api/wallet/:userId/withdraw
router.post('/:userId/withdraw', express.json(), walletController.withdraw);

module.exports = router;
