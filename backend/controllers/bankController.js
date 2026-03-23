const BankAccountService = require('../services/bankAccountService');

exports.getBanks = async (req, res) => {
  try {
    const { userId } = req.params;
    const banks = await BankAccountService.getBanks(userId);
    res.json(banks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addBank = async (req, res) => {
  try {
    const { userId } = req.params;
    const { bankName, accountNumber } = req.body;
    const bankAccount = await BankAccountService.addBank(userId, { bankName, accountNumber });
    res.status(201).json(bankAccount);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
