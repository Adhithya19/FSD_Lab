import React from 'react';

const BookItem = ({ book, onEdit, onDelete }) => {
  const getStatusBadge = (status) => {
    const badges = {
      'read': { emoji: '✅', text: 'Read', class: 'status-read' },
      'reading': { emoji: '📖', text: 'Reading', class: 'status-reading' },
      'to-read': { emoji: '📚', text: 'To Read', class: 'status-toread' }
    };
    return badges[status] || badges['to-read'];
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  const statusBadge = getStatusBadge(book.status);

  return (
    <div className="book-card">
      <div className="book-cover">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} />
        ) : (
          <div className="book-cover-placeholder">
            <span className="book-icon">📕</span>
          </div>
        )}
      </div>
      
      <div className="book-content">
        <div className="book-header">
          <h3 className="book-title">{book.title}</h3>
          <span className={`status-badge ${statusBadge.class}`}>
            {statusBadge.emoji} {statusBadge.text}
          </span>
        </div>
        
        <p className="book-author">👤 {book.author}</p>
        <p className="book-genre">🏷️ {book.genre}</p>
        <p className="book-year">📅 {book.year}</p>
        <div className="book-rating">
          {renderStars(book.rating)}
        </div>
        
        {book.description && (
          <p className="book-description">{book.description}</p>
        )}
        
        <div className="book-actions">
          <button 
            className="btn-edit" 
            onClick={() => onEdit(book)}
          >
            ✏️ Edit
          </button>
          <button 
            className="btn-delete" 
            onClick={() => onDelete(book._id)}
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookItem;