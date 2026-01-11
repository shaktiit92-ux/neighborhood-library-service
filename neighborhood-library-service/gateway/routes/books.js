const express = require('express');

module.exports = (client) => {
    const router = express.Router();

    // Route to create a new book
    router.post('/', (req, res) => {
        const { title, author, isbn } = req.body;
        const request = {
            book: { title, author, isbn }
        };
        client.createBook(request, (error, response) => {
            if (error) {
                console.error('gRPC Error:', error);
                return res.status(500).json({ error: error.message || 'Failed to create book' });
            }
            res.status(201).json(response.book || response);
        });
    });

    // Route to list all books
    router.get('/', (req, res) => {
        const request = {};
        client.listBooks(request, (error, response) => {
            if (error) {
                console.error('gRPC Error:', error);
                return res.status(500).json({ error: error.message || 'Failed to list books' });
            }
            // Return books from response
            res.status(200).json({ books: response.books || [] });
        });
    });

    // Route to update a book
    router.put('/:id', (req, res) => {
        const { title, author, isbn } = req.body;
        const request = {
            book: { id: parseInt(req.params.id), title, author, isbn }
        };
        client.updateBook(request, (error, response) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.status(200).json(response.book);
        });
    });

    // Route to borrow a book
    router.post('/borrow', (req, res) => {
        const { member_id, book_id } = req.body;
        const request = {
            member_id: parseInt(member_id),
            book_id: parseInt(book_id)
        };
        client.borrowBook(request, (error, response) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.status(200).json(response.borrowing);
        });
    });

    // Route to return a book
    router.post('/return', (req, res) => {
        const { borrowing_id } = req.body;
        const request = {
            borrowing_id: parseInt(borrowing_id)
        };
        client.returnBook(request, (error, response) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.status(200).json(response.borrowing);
        });
    });

    return router;
};