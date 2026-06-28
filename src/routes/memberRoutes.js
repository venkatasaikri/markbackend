const express = require('express');
const { getMembers, deleteMember, getMyBorrowedBooks } = require('../controllers/memberController');
const { protect } = require('../middlewares/auth');
const { restrictTo } = require('../middlewares/role');

const router = express.Router();

router.use(protect);

// Member routes
router.get('/me/books', restrictTo('member'), getMyBorrowedBooks);

// Librarian routes
router.get('/', restrictTo('librarian'), getMembers);
router.delete('/:id', restrictTo('librarian'), deleteMember);

module.exports = router;
