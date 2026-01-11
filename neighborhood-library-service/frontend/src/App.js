import React from 'react';
import BookList from './components/BookList';
import BorrowBook from './components/BorrowBook';
import CreateBook from './components/CreateBook';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📚 Neighborhood Library Service</h1>
        <p>Manage books, members, and borrowing operations</p>
      </header>
      
      <main className="app-main">
        <section className="section">
          <h2>Books</h2>
          <div className="section-content">
            <div className="subsection">
              <h3>List Books</h3>
              <BookList />
            </div>
            <div className="subsection">
              <h3>Create Book</h3>
              <CreateBook />
            </div>
          </div>
        </section>

        <section className="section">
          <h2>Borrowing</h2>
          <div className="section-content">
            <BorrowBook />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;