const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

const getBalance = async (userId) => {
  const wallet = await Wallet.findOne({ userId });
  return wallet ? wallet.balance : 0;
};

const deposit = async (userId, amount) => {
  if (amount <= 0) throw new Error('Amount must be positive');
  const session = await Transaction.startSession();
  try {
    await session.withTransaction(async () => {
      const wallet = await Wallet.findOneAndUpdate(
        { userId },
        { $inc: { balance: amount } },
        { upsert: true, new: true, session }
      );
      await Transaction.create([{
        walletId: wallet._id,
        type: 'deposit',
        amount,
        status: 'success'
      }], { session });
    });
  } finally {
    await session.endSession();
  }
};

const withdraw = async (userId, amount) => {
  if (amount <= 0) throw new Error('Amount must be positive');
  const session = await Transaction.startSession();
  try {
    await session.withTransaction(async () => {
      const wallet = await Wallet.findOne({ userId });
      if (!wallet || wallet.balance < amount) {
        throw new Error('Insufficient balance');
      }
      await Wallet.findByIdAndUpdate(
        wallet._id,
        { $inc: { balance: -amount } },
        { session }
      );
      await Transaction.create([{
        walletId: wallet._id,
        type: 'withdraw',
        amount,
        status: 'success'
      }], { session });
    });
  } finally {
    await session.endSession();
  }
};

module.exports = { getBalance, deposit, withdraw };
