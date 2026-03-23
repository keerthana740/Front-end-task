const BankAccount = require('../models/BankAccount');

const getBanks = async (userId) => {
  return await BankAccount.find({ userId });
};

const addBank = async (userId, data) => {
  const { bankName, accountNumber } = data;
  if (!bankName || !accountNumber) throw new Error('Bank name and account number required');
  return await BankAccount.create({ userId, bankName, accountNumber });
};

module.exports = { getBanks, addBank };
