const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a book title'],
    trim: true,
  },
  author: {
    type: String,
    required: [true, 'Please provide an author'],
    trim: true,
  },
  isbn: {
    type: String,
    required: [true, 'Please provide an ISBN'],
    unique: true,
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    trim: true,
  },
  quantity: {
    type: Number,
    required: [true, 'Please provide the total quantity'],
    min: [0, 'Quantity cannot be negative'],
  },
  availableQuantity: {
    type: Number,
    required: [true, 'Please provide available quantity'],
    min: [0, 'Available quantity cannot be negative'],
  }
}, { timestamps: true });

// Optional: create index for search
bookSchema.index({ title: 'text', author: 'text' });

module.exports = mongoose.model('Book', bookSchema);
