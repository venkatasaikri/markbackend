const User = require('../models/User');
const BorrowRecord = require('../models/BorrowRecord');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// @desc    Get all members
// @route   GET /api/members
// @access  Private (Librarian)
exports.getMembers = catchAsync(async (req, res, next) => {
  const members = await User.find({ role: 'member' }).select('-password');
  
  res.status(200).json({
    success: true,
    count: members.length,
    data: members
  });
});

// @desc    Delete a member
// @route   DELETE /api/members/:id
// @access  Private (Librarian)
exports.deleteMember = catchAsync(async (req, res, next) => {
  const member = await User.findOne({ _id: req.params.id, role: 'member' });
  
  if (!member) {
    return next(new AppError('Member not found', 404));
  }
  
  await User.findByIdAndDelete(member._id);
  
  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Get my borrowed books
// @route   GET /api/members/me/books
// @access  Private (Member)
exports.getMyBorrowedBooks = catchAsync(async (req, res, next) => {
  const borrowedBooks = await BorrowRecord.find({ user: req.user.id })
    .populate('book', 'title author isbn category');
    
  res.status(200).json({
    success: true,
    count: borrowedBooks.length,
    data: borrowedBooks
  });
});
