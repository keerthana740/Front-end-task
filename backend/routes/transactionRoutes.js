const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');

// GET /api/transactions/:walletId?page=1&limit=10
router.get('/:walletId', transactionController.getTransactions);

module.exports = router;
