const Book = require('../models/Book');
const BorrowRecord = require('../models/BorrowRecord');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// @desc    Add a new book
// @route   POST /api/books
// @access  Private (Librarian)
exports.addBook = catchAsync(async (req, res, next) => {
  const existingBook = await Book.findOne({ isbn: req.body.isbn });
  if (existingBook) {
    return next(new AppError('Book with this ISBN already exists', 400));
  }

  const newBookData = { ...req.body };
  if (newBookData.availableQuantity === undefined) {
    newBookData.availableQuantity = newBookData.quantity;
  } else if (newBookData.availableQuantity > newBookData.quantity) {
    return next(new AppError('Available quantity cannot be greater than total quantity', 400));
  }

  const book = await Book.create(newBookData);

  res.status(201).json({
    success: true,
    data: book
  });
});

// @desc    Get all books
// @route   GET /api/books
// @access  Private (Authenticated)
exports.getBooks = catchAsync(async (req, res, next) => {
  // Bonus: Search, Filter, Pagination
  const { search, category, page = 1, limit = 10 } = req.query;
  
  const queryObj = {};
  
  // Filter by category
  if (category) {
    queryObj.category = category;
  }
  
  // Search by title or author
  if (search) {
    queryObj.$text = { $search: search };
  }
  
  const skip = (page - 1) * limit;

  const books = await Book.find(queryObj)
    .skip(skip)
    .limit(parseInt(limit));
    
  const total = await Book.countDocuments(queryObj);

  res.status(200).json({
    success: true,
    count: books.length,
    total,
    page: parseInt(page),
    totalPages: Math.ceil(total / limit),
    data: books
  });
});

// @desc    Get book details
// @route   GET /api/books/:id
// @access  Private (Authenticated)
exports.getBook = catchAsync(async (req, res, next) => {
  const book = await Book.findById(req.params.id);
  
  if (!book) {
    return next(new AppError('Book not found', 404));
  }
  
  res.status(200).json({
    success: true,
    data: book
  });
});

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Private (Librarian)
exports.updateBook = catchAsync(async (req, res, next) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  
  if (!book) {
    return next(new AppError('Book not found', 404));
  }
  
  res.status(200).json({
    success: true,
    data: book
  });
});

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private (Librarian)
exports.deleteBook = catchAsync(async (req, res, next) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  
  if (!book) {
    return next(new AppError('Book not found', 404));
  }
  
  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Borrow a book
// @route   POST /api/books/:id/borrow
// @access  Private (Member)
exports.borrowBook = catchAsync(async (req, res, next) => {
  const bookId = req.params.id;
  const userId = req.user.id;

  const book = await Book.findById(bookId);
  if (!book) {
    return next(new AppError('Book not found', 404));
  }

  if (book.availableQuantity <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Book is currently unavailable.'
    });
  }

  // Check if user already borrowed this book and hasn't returned it
  const existingBorrow = await BorrowRecord.findOne({
    user: userId,
    book: bookId,
    status: 'borrowed'
  });

  if (existingBorrow) {
    return next(new AppError('You have already borrowed this book and not returned it', 400));
  }

  // Transaction-like approach without actual replica set
  book.availableQuantity -= 1;
  await book.save();

  const borrowRecord = await BorrowRecord.create({
    user: userId,
    book: bookId
  });

  res.status(200).json({
    success: true,
    data: borrowRecord
  });
});

// @desc    Return a book
// @route   POST /api/books/:id/return
// @access  Private (Member)
exports.returnBook = catchAsync(async (req, res, next) => {
  const bookId = req.params.id;
  const userId = req.user.id;

  // Find the borrow record
  const borrowRecord = await BorrowRecord.findOne({
    user: userId,
    book: bookId,
    status: 'borrowed'
  });

  if (!borrowRecord) {
    return next(new AppError('You have not borrowed this book or already returned it', 400));
  }

  // Update book availability
  const book = await Book.findById(bookId);
  book.availableQuantity += 1;
  await book.save();

  // Update borrow record
  borrowRecord.status = 'returned';
  borrowRecord.returnDate = Date.now();
  await borrowRecord.save();

  res.status(200).json({
    success: true,
    data: borrowRecord
  });
});
