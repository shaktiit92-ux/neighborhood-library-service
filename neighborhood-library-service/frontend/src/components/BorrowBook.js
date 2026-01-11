import React, { useState } from 'react';
import axios from 'axios';

const BorrowBook = () => {
    const [memberId, setMemberId] = useState('');
    const [bookId, setBookId] = useState('');
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleBorrowBook = async (e) => {
        e.preventDefault();
        
        if (!memberId.trim() || !bookId.trim()) {
            setMessage('Please fill in all required fields.');
            setIsSuccess(false);
            return;
        }

        try {
            setLoading(true);
            const response = await axios.post('/api/borrow', { 
                member_id: parseInt(memberId), 
                book_id: parseInt(bookId) 
            });
            setMessage(`✅ Book borrowed successfully! (ID: ${response.data?.id || 'N/A'})`);
            setIsSuccess(true);
            setMemberId('');
            setBookId('');
            
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            const errorMsg = err.response?.data?.error || err.message || 'Unknown error';
            setMessage(`❌ Error borrowing book: ${errorMsg}`);
            setIsSuccess(false);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleBorrowBook}>
                <div>
                    <input
                        type="number"
                        placeholder="Member ID *"
                        value={memberId}
                        onChange={(e) => setMemberId(e.target.value)}
                        disabled={loading}
                        required
                    />
                </div>
                <div>
                    <input
                        type="number"
                        placeholder="Book ID *"
                        value={bookId}
                        onChange={(e) => setBookId(e.target.value)}
                        disabled={loading}
                        required
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? 'Borrowing...' : '📕 Borrow Book'}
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

export default BorrowBook;