const express = require('express');

module.exports = (client) => {
    const router = express.Router();

    // Route to borrow a book
    router.post('/', (req, res) => {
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

    // Route to list borrowed books
    router.get('/:member_id', (req, res) => {
        const { member_id } = req.params;
        const request = {
            member_id: parseInt(member_id)
        };
        client.listBorrowedBooks(request, (error, response) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.status(200).json(response.borrowings);
        });
    });

    return router;
};