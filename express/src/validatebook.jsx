// src/middleware/validateBook.js
module.exports = (req, res, next) => {
  const { title, author, year } = req.body;

  // For POST and PUT we expect title & author (PUT will send all fields)
  if (req.method === 'POST' || req.method === 'PUT') {
    if (!title || typeof title !== 'string') return res.status(400).json({ error: 'title is required and must be a string' });
    if (!author || typeof author !== 'string') return res.status(400).json({ error: 'author is required and must be a string' });
    if (year !== undefined && typeof year !== 'number') return res.status(400).json({ error: 'year must be a number' });
  } else {
    // For PATCH allow partial updates, but validate types if present
    if (title !== undefined && typeof title !== 'string') return res.status(400).json({ error: 'title must be a string' });
    if (author !== undefined && typeof author !== 'string') return res.status(400).json({ error: 'author must be a string' });
    if (year !== undefined && typeof year !== 'number') return res.status(400).json({ error: 'year must be a number' });
  }

  next();
};
