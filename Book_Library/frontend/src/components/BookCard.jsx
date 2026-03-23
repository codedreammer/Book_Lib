import { Check, Plus, Trash2 } from 'lucide-react';

const BookCard = ({ book, onAddToCart, inCart, isSavedBook, onDelete }) => {
  const getIdentifier = (b) => b._id || b.openLibraryId || b.id || b.key;
  
  return (
    <div className="book-card fade-in">
      <div className="book-cover-container">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} className="book-cover" />
        ) : (
          <div className="book-cover-placeholder">
            <span>No Cover</span>
          </div>
        )}
        
        {isSavedBook && (
          <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
            <span style={{ background: 'var(--secondary)', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>
              Saved
            </span>
          </div>
        )}
      </div>
      
      <div className="book-details">
        <h3 className="book-title" title={book.title}>{book.title}</h3>
        <p className="book-author" title={book.author}>{book.author}</p>
        
        <div className="book-actions">
          <button
            className={`btn ${inCart ? 'btn-outline' : 'btn-primary'}`}
            onClick={() => onAddToCart(book)}
            disabled={inCart}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '0.6rem' }}
          >
            {inCart ? (
              <><Check size={18} /> In Cart</>
            ) : (
              <><Plus size={18} /> Add to Cart</>
            )}
          </button>
          
          {isSavedBook && onDelete && (
            <button 
              className="btn btn-danger" 
              onClick={() => onDelete(book._id)}
              style={{ padding: '0.6rem', flex: '0 0 auto' }}
              title="Delete from Database"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;
