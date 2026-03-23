import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BookList from './components/BookList';
import Cart from './components/Cart';
import AddBook from './components/AddBook';

function App() {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('librisync_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (err) {
        console.error('Failed to load cart', err);
      }
    }
  }, []);

  // Save cart to local storage when it changes
  useEffect(() => {
    localStorage.setItem('librisync_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (book) => {
    const bookId = book._id || book.openLibraryId || book.id || book.key;
    const isAlreadyInCart = cartItems.some(
      (item) => (item._id || item.openLibraryId || item.id || item.key) === bookId
    );

    if (!isAlreadyInCart) {
      setCartItems([...cartItems, book]);
    }
  };

  const removeFromCart = (bookId) => {
    setCartItems(cartItems.filter((item) => {
      const id = item._id || item.openLibraryId || item.id || item.key;
      return id !== bookId;
    }));
  };

  return (
    <Router>
      <Navbar cartCount={cartItems.length} />
      <main className="main-content">
        <Routes>
          <Route 
            path="/" 
            element={<BookList cartItems={cartItems} addToCart={addToCart} />} 
          />
          <Route 
            path="/cart" 
            element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />} 
          />
          <Route 
            path="/add-book" 
            element={<AddBook />} 
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
