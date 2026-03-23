const WalletService = require('../services/walletService');

exports.getBalance = async (req, res) => {
  try {
    const { userId } = req.params;
    const balance = await WalletService.getBalance(userId);
    res.json({ balance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deposit = async (req, res) => {
  try {
    const { userId } = req.params;
    const { amount } = req.body;
    await WalletService.deposit(userId, amount);
    res.json({ message: 'Deposit successful' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.withdraw = async (req, res) => {
  try {
    const { userId } = req.params;
    const { amount } = req.body;
    await WalletService.withdraw(userId, amount);
    res.json({ message: 'Withdraw successful' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
