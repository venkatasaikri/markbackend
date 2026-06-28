require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const seedLibrarian = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log('Connected to DB for seeding...');

    const existingLibrarian = await User.findOne({ role: 'librarian' });

    if (existingLibrarian) {
      console.log('Librarian already exists. Seed skipped.');
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    await User.create({
      name: 'Admin Librarian',
      email: 'admin@library.com',
      password: hashedPassword,
      role: 'librarian'
    });

    console.log('Librarian created successfully!');
    console.log('Email: admin@library.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding librarian:', error);
    process.exit(1);
  }
};

seedLibrarian();
