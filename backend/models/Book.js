const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  genre: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    required: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  description: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['read', 'reading', 'to-read'],
    default: 'to-read'
  },
  coverImage: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);