import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import LogoSlider from '../components/LogoSlider';

const Products = ({ searchTerm, addToCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
        setFilteredProducts(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products/categories');
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, products]);

  return (
    
    <div className="products-page" style={{ padding: '40px 0' }}>
      <div className="container">
        <h2 className="section-title">Our Products</h2>
        <div style={{ marginBottom: '30px', display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
          <button
            onClick={() => setSelectedCategory('all')}
            className={selectedCategory === 'all' ? 'btn-primary' : ''}
            style={{
              padding: '10px 20px',
              borderRadius: '25px',
              border: '2px solid #6a11cb',
              background: selectedCategory === 'all' ? '#6a11cb' : 'transparent',
              color: selectedCategory === 'all' ? 'white' : '#6a11cb',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            All Products
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 'btn-primary' : ''}
              style={{
                padding: '10px 20px',
                borderRadius: '25px',
                border: '2px solid #6a11cb',
                background: selectedCategory === category ? '#6a11cb' : 'transparent',
                color: selectedCategory === category ? 'white' : '#6a11cb',
                cursor: 'pointer',
                textTransform: 'capitalize',
                transition: 'all 0.3s ease'
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <>
            <p style={{ textAlign: 'center', marginBottom: '30px' }}>
              Showing {filteredProducts.length} products
              {searchTerm && ` for "${searchTerm}"`}
              {selectedCategory !== 'all' && ` in ${selectedCategory}`}
            </p>

            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} addToCart={addToCart} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </div>
            )}
          </>
        )}
           <LogoSlider />
      </div>
    </div>
  );
};
export default Products;