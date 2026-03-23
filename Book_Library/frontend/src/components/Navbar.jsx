import { BookOpen, ShoppingCart, PlusCircle, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ cartCount }) => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-brand">
          <BookOpen className="text-primary" size={28} />
          <span>LibriSync</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            <Home size={20} /> <span className="hidden-mobile">Home</span>
          </Link>
          <Link to="/add-book" className={`nav-link ${location.pathname === '/add-book' ? 'active' : ''}`}>
            <PlusCircle size={20} /> <span className="hidden-mobile">Add Book</span>
          </Link>
          <Link to="/cart" className={`nav-link ${location.pathname === '/cart' ? 'active' : ''}`}>
            <div className="cart-icon-wrapper">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <span className="hidden-mobile">Cart</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
