// src/controllers/booksController.js
const { v4: uuidv4 } = require('uuid');

// In-memory "database"
let books = [
  { id: uuidv4(), title: 'Clean Code', author: 'Robert C. Martin', year: 2008 },
  { id: uuidv4(), title: 'You Don\'t Know JS', author: 'Kyle Simpson', year: 2015 }
];

exports.list = (req, res) => {
  const q = req.query.q;
  if (q) {
    const qLower = q.toLowerCase();
    return res.json(books.filter(b => b.title.toLowerCase().includes(qLower) || b.author.toLowerCase().includes(qLower)));
  }
  res.json(books);
};

exports.getById = (req, res, next) => {
  const book = books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
};

exports.create = (req, res, next) => {
  const { title, author, year } = req.body;
  const newBook = { id: uuidv4(), title, author, year };
  books.push(newBook);
  res.status(201).json(newBook);
};

exports.update = (req, res, next) => {
  const idx = books.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Book not found' });
  const { title, author, year } = req.body;
  books[idx] = { id: req.params.id, title, author, year };
  res.json(books[idx]);
};

exports.partialUpdate = (req, res, next) => {
  const book = books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  const { title, author, year } = req.body;
  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (year !== undefined) book.year = year;
  res.json(book);
};

exports.remove = (req, res, next) => {
  const beforeLen = books.length;
  books = books.filter(b => b.id !== req.params.id);
  if (books.length === beforeLen) return res.status(404).json({ error: 'Book not found' });
  res.status(204).send();
};
