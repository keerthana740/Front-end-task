const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
const Wallet = require('./models/Wallet');
const { ObjectId } = require('mongoose').Types;

const app = express();
const PORT = 5000;
const MONGO_URI = 'mongodb+srv://keerthanasunil2004_db_user:8Ik02y64UB5Noyif@cluster0.qcziebo.mongodb.net/walletdb';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/wallet', require('./routes/walletRoutes'));
app.use('/api/banks', require('./routes/bankRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));

// Seed test data (run once)
const seedTestData = async () => {
  try {
    const testUserId = new ObjectId('507f1f77bcf86cd799439011');
    let user = await User.findById(testUserId);
    if (!user) {
      user = await User.create({ _id: testUserId, name: 'John Doe', email: 'john@example.com' });
    }
    let wallet = await Wallet.findOne({ userId: testUserId });
    if (!wallet) {
      wallet = await Wallet.create({ userId: testUserId, balance: 15420.50 });
    }
    let bank = await BankAccount.findOne({ userId: testUserId });
    if (!bank) {
      await BankAccount.create({ 
        userId: testUserId, 
        bankName: 'Chase Bank', 
        accountNumber: '1234567890',
        balance: 25000 
      });
    }
    // Seed transactions
    await Transaction.create([
      { walletId: wallet._id, type: 'deposit', amount: 1000, status: 'success' },
      { walletId: wallet._id, type: 'withdraw', amount: 500, status: 'success' },
      { walletId: wallet._id, type: 'deposit', amount: 2000, status: 'success' }
    ], { ordered: false });
    console.log('Test data seeded for userId:', testUserId);
  } catch (err) {
    console.log('Seed skipped:', err.message);
  }
};

// Connect DB & Start
mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await seedTestData();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('MongoDB connection error:', err));

// Test endpoint
app.get('/api/test-user-id', (req, res) => res.json({ testUserId: new ObjectId('507f1f77bcf86cd799439011') })); // Fixed test ID for frontend
