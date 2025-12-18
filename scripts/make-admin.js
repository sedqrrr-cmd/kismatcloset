#!/usr/bin/env node

/**
 * Admin Setup Script
 * Run this script to make a user an admin
 *
 * Usage: node scripts/make-admin.js <email>
 * Example: node scripts/make-admin.js user@example.com
 */

const mongoose = require('mongoose');

// Replace with your actual MongoDB URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kismatcloset';

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: { type: String, default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);

async function makeAdmin(email) {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const user = await User.findOneAndUpdate(
      { email: email },
      { role: 'admin' },
      { new: true }
    );

    if (user) {
      console.log(`✅ Successfully made ${user.name} (${user.email}) an admin!`);
      console.log('You can now access the admin panel at /admin');
    } else {
      console.log(`❌ User with email ${email} not found`);
      console.log('Make sure the user has signed up first');
    }

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// Get email from command line arguments
const email = process.argv[2];

if (!email) {
  console.log('❌ Please provide an email address');
  console.log('Usage: node scripts/make-admin.js <email>');
  console.log('Example: node scripts/make-admin.js user@example.com');
  process.exit(1);
}

makeAdmin(email);