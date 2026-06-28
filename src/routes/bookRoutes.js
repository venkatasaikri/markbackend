const express = require('express');
const {
  getBooks,
  getBook,
  addBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook
} = require('../controllers/bookController');
const { protect } = require('../middlewares/auth');
const { restrictTo } = require('../middlewares/role');
const { validate } = require('../middlewares/validate');
const { bookSchema, bookUpdateSchema } = require('../utils/validators');

const router = express.Router();

// Publicly authenticated access (Member & Librarian)
router.use(protect);

router.get('/', getBooks);
router.get('/:id', getBook);

// Member only routes
router.post('/:id/borrow', restrictTo('member'), borrowBook);
router.post('/:id/return', restrictTo('member'), returnBook);

// Librarian only routes
router.post('/', restrictTo('librarian'), validate(bookSchema), addBook);
router.put('/:id', restrictTo('librarian'), validate(bookUpdateSchema), updateBook);
router.delete('/:id', restrictTo('librarian'), deleteBook);

module.exports = router;
