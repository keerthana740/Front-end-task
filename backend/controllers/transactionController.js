const TransactionService = require('../services/transactionService');

exports.getTransactions = async (req, res) => {
  try {
    const { walletId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const transactions = await TransactionService.getTransactions(walletId, parseInt(page), parseInt(limit));
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
