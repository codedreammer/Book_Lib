import Book from '../models/Book.js';

// In-memory array fallback
let inMemoryBooks = [];
let useDatabase = false;

export const setDatabaseStatus = (status) => {
  useDatabase = status;
};

// @desc    Get all books
// @route   GET /books
export const getBooks = async (req, res) => {
  try {
    if (useDatabase) {
      const books = await Book.find().sort({ createdAt: -1 });
      res.json(books);
    } else {
      res.json(inMemoryBooks);
    }
  } catch (error) {
    console.error('Error in getBooks:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Add a book
// @route   POST /books
export const addBook = async (req, res) => {
  try {
    const { title, author, coverImage, openLibraryId, description } = req.body;

    if (!title || !author) {
      return res.status(400).json({ message: 'Title and author are required' });
    }

    if (useDatabase) {
      const newBook = new Book({
        title,
        author,
        coverImage,
        openLibraryId,
        description,
      });
      const savedBook = await newBook.save();
      res.status(201).json(savedBook);
    } else {
      const newBook = {
        _id: Math.random().toString(36).substr(2, 9),
        title,
        author,
        coverImage,
        openLibraryId,
        description,
        createdAt: new Date(),
      };
      inMemoryBooks = [newBook, ...inMemoryBooks];
      res.status(201).json(newBook);
    }
  } catch (error) {
    console.error('Error in addBook:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a book
// @route   DELETE /books/:id
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (useDatabase) {
      const book = await Book.findById(id);

      if (!book) {
        return res.status(404).json({ message: 'Book not found' });
      }

      await book.deleteOne();
      res.json({ message: 'Book removed' });
    } else {
      const initialLength = inMemoryBooks.length;
      inMemoryBooks = inMemoryBooks.filter((book) => book._id !== id);

      if (inMemoryBooks.length === initialLength) {
        return res.status(404).json({ message: 'Book not found' });
      }

      res.json({ message: 'Book removed' });
    }
  } catch (error) {
    console.error('Error in deleteBook:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};
