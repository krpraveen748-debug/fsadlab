const express = require('express');
const app = express();

app.use(express.json());

let books = [
  { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', price: 25, quantity: 10 },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', price: 15.50, quantity: 5 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 10, quantity: 7 }
];

// GET all books
app.get('/books', (req, res) => res.json(books));

// GET book by ID
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  console.log(typeof(req.params.id), " ", book);

  if (book)
    res.json(book);
  else
    res.status(201).send(" book not found");
});

// POST a new book
app.post('/books', (req, res) => {
  const newBook = { ...req.body, id: books.length + 1 };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PATCH method
app.patch('/books', (req, res) => res.send("in the patch method"));

// PUT method
app.put('/books', (req, res) => res.send("in the put method"));

// DELETE book by ID
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));

  if (index === -1)
    return res.status(404).json({ message: 'Book not found' });

  books.splice(index, 1);
  res.json({ message: 'Book deleted successfully' });
});

// Start server
app.listen(3000, () => console.log("Server is running on http://localhost:3000"));
