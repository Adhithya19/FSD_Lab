import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import './App.css';

const API_URL = 'http://localhost:5000/api/books';

function App() {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
      alert('Failed to fetch books');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      const response = await axios.post(API_URL, bookData);
      setBooks([response.data, ...books]);
      setShowForm(false);
      alert('Book added successfully!');
    } catch (error) {
      console.error('Error adding book:', error);
      alert('Failed to add book');
    }
  };

  const handleUpdateBook = async (id, bookData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, bookData);
      setBooks(books.map(book => book._id === id ? response.data : book));
      setEditingBook(null);
      setShowForm(false);
      alert('Book updated successfully!');
    } catch (error) {
      console.error('Error updating book:', error);
      alert('Failed to update book');
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setBooks(books.filter(book => book._id !== id));
        alert('Book deleted successfully!');
      } catch (error) {
        console.error('Error deleting book:', error);
        alert('Failed to delete book');
      }
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingBook(null);
    setShowForm(false);
  };

  const filteredBooks = books.filter(book => {
    const matchesFilter = filter === 'all' || book.status === filter;
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.genre.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: books.length,
    read: books.filter(b => b.status === 'read').length,
    reading: books.filter(b => b.status === 'reading').length,
    toRead: books.filter(b => b.status === 'to-read').length
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1 className="logo">📚 My Book Library</h1>
          <button 
            className="btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Close' : '+ Add Book'}
          </button>
        </div>
      </header>

      <main className="main">
        <div className="container">
          {showForm && (
            <BookForm
              book={editingBook}
              onSubmit={editingBook ? handleUpdateBook : handleAddBook}
              onCancel={handleCancel}
            />
          )}

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Books</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.read}</div>
              <div className="stat-label">Read</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.reading}</div>
              <div className="stat-label">Reading</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.toRead}</div>
              <div className="stat-label">To Read</div>
            </div>
          </div>

          <div className="controls">
            <input
              type="text"
              className="search-input"
              placeholder="🔍 Search books by title, author, or genre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button 
                className={`filter-btn ${filter === 'read' ? 'active' : ''}`}
                onClick={() => setFilter('read')}
              >
                Read
              </button>
              <button 
                className={`filter-btn ${filter === 'reading' ? 'active' : ''}`}
                onClick={() => setFilter('reading')}
              >
                Reading
              </button>
              <button 
                className={`filter-btn ${filter === 'to-read' ? 'active' : ''}`}
                onClick={() => setFilter('to-read')}
              >
                To Read
              </button>
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading books...</div>
          ) : (
            <BookList
              books={filteredBooks}
              onEdit={handleEdit}
              onDelete={handleDeleteBook}
            />
          )}

          {!loading && filteredBooks.length === 0 && (
            <div className="empty-state">
              <p>📖 No books found. Add your first book to get started!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;