// src/routes/books.js
const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');
const validateBook = require('../middleware/validateBook');

// GET /api/books - list books (with optional ?q= search)
router.get('/', booksController.list);

// GET /api/books/:id - get one book
router.get('/:id', booksController.getById);

// POST /api/books - create book
router.post('/', validateBook, booksController.create);

// PUT /api/books/:id - update book
router.put('/:id', validateBook, booksController.update);

// PATCH /api/books/:id - partial update
router.patch('/:id', booksController.partialUpdate);

// DELETE /api/books/:id - delete book
router.delete('/:id', booksController.remove);

module.exports = router;
