const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [];

// Your routes here

app.get('/whoami', (req, res) => {
    res.status(200).json({ studentNumber: "2828138" });
});

app.get('/books', (req, res) => {
    res.status(200).json(books);
});

app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);



    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json(book);
});

app.post('/books', (req, res) => {
    const { id, title } = req.body;

    if (!id || !title) {
        return res.status(400).json({ error: "id and title are required" });
    }

    const newBook = {
        id,
        title,
        details: []
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    book.title = req.body.title || book.title;

    res.status(200).json(book);
});

app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    books.splice(index, 1);

    res.status(200).json({ message: "Book deleted" });
});

app.post('/books/:id/details', (req, res) => {
    const book = books.find(b => b.id === req.params.id);

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    const detail = req.body;

    book.details.push(detail);

    res.status(201).json(detail);
});

app.delete('/books/:id/details/:detailId', (req, res) => {
    const book = books.find(b => b.id === req.params.id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    const index = book.details.findIndex(d => d.id === req.params.detailId);

    if (index === -1) {
        return res.status(404).json({ message: "Detail not found" });
    }

    book.details.splice(index, 1);

    res.status(200).json({ message: "Detail deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

