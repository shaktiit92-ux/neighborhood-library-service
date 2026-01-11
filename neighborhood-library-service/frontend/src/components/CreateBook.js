import React, { useState } from 'react';
import axios from 'axios';

const CreateBook = () => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [isbn, setIsbn] = useState('');
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!title.trim() || !author.trim()) {
            setMessage('Please fill in all required fields.');
            setIsSuccess(false);
            return;
        }

        try {
            setLoading(true);
            const response = await axios.post('/api/books', { 
                title: title.trim(), 
                author: author.trim(),
                isbn: isbn.trim()
            });
            
            setMessage(`✅ Book created successfully: "${response.data?.title || title}"`);
            setIsSuccess(true);
            setTitle('');
            setAuthor('');
            setIsbn('');
            
            // Clear message after 3 seconds
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            const errorMsg = error.response?.data?.error || error.message || 'Unknown error';
            setMessage(`❌ Error creating book: ${errorMsg}`);
            setIsSuccess(false);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        placeholder="Book Title *"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        disabled={loading}
                        required
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Author Name *"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        disabled={loading}
                        required
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="ISBN (Optional)"
                        value={isbn}
                        onChange={(e) => setIsbn(e.target.value)}
                        disabled={loading}
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? 'Creating...' : '📖 Create Book'}
                </button>
            </form>
            {message && (
                <div className={`message ${isSuccess ? 'success-message' : 'error-message'}`}>
                    {message}
                </div>
            )}
        </div>
    );
};

export default CreateBook;