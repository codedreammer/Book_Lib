import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  coverImage: {
    type: String, // URL to the image
  },
  openLibraryId: {
    type: String, // To avoid duplicates from API
  },
  description: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const Book = mongoose.model('Book', bookSchema);
export default Book;
