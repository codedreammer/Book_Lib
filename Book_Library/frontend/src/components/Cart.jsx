import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = ({ cartItems, removeFromCart }) => {
  return (
    <div className="container fade-in">
      <h1>Your Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="empty-state">
          <ShoppingCart size={48} className="empty-icon mx-auto" style={{ margin: '0 auto', display: 'block' }} />
          <h2>Your cart is empty</h2>
          <p className="mt-2 text-muted">Looks like you haven't added any books yet.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {cartItems.map((book) => (
            <div key={book.id || book._id || book.openLibraryId} className="book-card">
              <div className="book-cover-container">
                {book.coverImage ? (
                  <img src={book.coverImage} alt={book.title} className="book-cover" />
                ) : (
                  <div className="book-cover-placeholder">
                    <span>No Cover</span>
                  </div>
                )}
              </div>
              <div className="book-details">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">{book.author}</p>
                <div className="book-actions">
                  <button
                    className="btn btn-danger"
                    onClick={() => removeFromCart(book.id || book._id || book.openLibraryId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
