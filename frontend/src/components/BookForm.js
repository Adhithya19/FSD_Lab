import React, { useState, useEffect } from 'react';

const BookForm = ({ book, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    year: new Date().getFullYear(),
    rating: 3,
    description: '',
    status: 'to-read',
    coverImage: ''
  });

  useEffect(() => {
    if (book) {
      setFormData(book);
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'rating' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (book) {
      onSubmit(book._id, formData);
    } else {
      onSubmit(formData);
    }
    setFormData({
      title: '',
      author: '',
      genre: '',
      year: new Date().getFullYear(),
      rating: 3,
      description: '',
      status: 'to-read',
      coverImage: ''
    });
  };

  return (
    <div className="book-form-container">
      <h2>{book ? '✏️ Edit Book' : '➕ Add New Book'}</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter book title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
              placeholder="Enter author name"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="genre">Genre *</label>
            <input
              type="text"
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              required
              placeholder="e.g., Fiction, Science, Mystery"
            />
          </div>

          <div className="form-group">
            <label htmlFor="year">Publication Year *</label>
            <input
              type="number"
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              required
              min="1800"
              max={new Date().getFullYear()}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="rating">Rating (1-5)</label>
            <select
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
            >
              <option value="1">⭐ 1 Star</option>
              <option value="2">⭐⭐ 2 Stars</option>
              <option value="3">⭐⭐⭐ 3 Stars</option>
              <option value="4">⭐⭐⭐⭐ 4 Stars</option>
              <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="to-read">📚 To Read</option>
              <option value="reading">📖 Reading</option>
              <option value="read">✅ Read</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="coverImage">Cover Image URL (optional)</label>
          <input
            type="url"
            id="coverImage"
            name="coverImage"
            value={formData.coverImage}
            onChange={handleChange}
            placeholder="https://example.com/book-cover.jpg"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Write a brief description or your thoughts about the book..."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {book ? '💾 Update Book' : '➕ Add Book'}
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            ✕ Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookForm;