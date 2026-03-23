import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BookPlus } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/books';

const AddBook = () => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    coverImage: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(API_URL, formData);
      navigate('/');
    } catch (err) {
      console.error('Error adding book:', err);
      alert('Failed to add book. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container fade-in">
      <div className="form-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <BookPlus size={32} color="var(--primary)" />
          <h2 style={{ margin: 0 }}>Add New Book</h2>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Book Title</label>
            <input
              type="text"
              name="title"
              className="input-field"
              placeholder="e.g. The Pragmatic Programmer"
              required
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Author Name</label>
            <input
              type="text"
              name="author"
              className="input-field"
              placeholder="e.g. Andrew Hunt"
              required
              value={formData.author}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Cover Image URL (Optional)</label>
            <input
              type="url"
              name="coverImage"
              className="input-field"
              placeholder="https://example.com/cover.jpg"
              value={formData.coverImage}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Description</label>
            <textarea
              name="description"
              className="input-field"
              style={{ minHeight: '120px', resize: 'vertical' }}
              placeholder="Brief summary of the book..."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem' }}
            disabled={loading}
          >
            {loading ? 'Adding...' : 'Save to Library'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
