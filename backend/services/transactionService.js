const Transaction = require('../models/Transaction');

const getTransactions = async (walletId, page, limit) => {
  const skip = (page - 1) * limit;
  const transactions = await Transaction.find({ walletId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate('walletId');
  const total = await Transaction.countDocuments({ walletId });
  return { transactions, total, page, limit };
};

module.exports = { getTransactions };
