import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import BookCard from './BookCard';
import { Search } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/books';

const BookList = ({ cartItems, addToCart }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('javascript');
  const [debouncedQuery, setDebouncedQuery] = useState('javascript');

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery || 'javascript');
    }, 600);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch from OpenLibrary API and Backend
  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch our own database books
      let dbBooks = [];
      try {
        const dbRes = await axios.get(API_URL);
        dbBooks = dbRes.data;
      } catch (err) {
        console.warn('Backend unavailable or empty, proceeding with external API');
      }

      // 2. Fetch external books
      const res = await axios.get(`https://openlibrary.org/search.json?q=${encodeURIComponent(debouncedQuery)}&limit=20`);
      
      const externalBooks = res.data.docs.map(doc => ({
        key: doc.key,
        openLibraryId: doc.key,
        title: doc.title,
        author: doc.author_name ? doc.author_name.join(', ') : 'Unknown Author',
        coverImage: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
      }));

      // Merge and filter out external books that match our own DB books
      const dbBooksIds = dbBooks.map(b => b.openLibraryId);
      const filteredExternal = externalBooks.filter(ext => !dbBooksIds.includes(ext.openLibraryId));
      
      setBooks([...dbBooks, ...filteredExternal]);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to fetch books. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchBooks(); // refresh list
    } catch (err) {
      console.error('Failed to delete', err);
      alert('Failed to delete book from database');
    }
  };

  const isBookInCart = (book) => {
    const bookId = book._id || book.openLibraryId || book.key;
    return cartItems.some(item => (item._id || item.openLibraryId || item.key) === bookId);
  };

  return (
    <div className="container">
      <div className="search-container">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          className="input-field search-input"
          placeholder="Search for books, authors..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading-spinner">
          <div className="spinner" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '4px solid var(--border)', borderTopColor: 'var(--primary)' }}></div>
          <p>Loading books...</p>
        </div>
      ) : error ? (
        <div className="empty-state" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}>
          <h2>Oops!</h2>
          <p>{error}</p>
        </div>
      ) : books.length === 0 ? (
        <div className="empty-state">
          <h2>No books found</h2>
          <p>Try adjusting your search terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {books.map((book, index) => {
            const isSaved = !!book._id;
            return (
              <BookCard
                key={book._id || book.openLibraryId || index}
                book={book}
                inCart={isBookInCart(book)}
                onAddToCart={addToCart}
                isSavedBook={isSaved}
                onDelete={isSaved ? handleDelete : null}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BookList;
