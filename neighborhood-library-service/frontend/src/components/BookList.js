import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BookList = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setLoading(true);
                const response = await axios.get('/api/books');
                setBooks(response.data.books || []);
                setError(null);
            } catch (error) {
                console.error('Error fetching books:', error);
                setError('Failed to load books. Please try again.');
                setBooks([]);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    return (
        <div>
            {loading && <p>Loading books...</p>}
            {error && <div className="error-message">{error}</div>}
            {!loading && books.length === 0 && !error && (
                <p style={{ color: '#999' }}>No books available yet. Create one!</p>
            )}
            {books.length > 0 && (
                <div className="list-container">
                    {books.map((book, idx) => (
                        <div key={idx} className="list-item">
                            <h4>{book.title}</h4>
                            <p><strong>Author:</strong> {book.author}</p>
                            {book.isbn && <p><strong>ISBN:</strong> {book.isbn}</p>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookList;