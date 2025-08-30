import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import LogoSlider from '../components/LogoSlider'; 
import axios from 'axios';


const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products?limit=8');
        setFeaturedProducts(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home">
      <HeroSlider />
      
      <section className="featured-products">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          {loading ? (
            <div className="loading">Loading products...</div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Link to="/products" className="btn-primary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Add the LogoSlider here */}
      <LogoSlider />

      <section className="about-section" style={{ padding: '60px 0', background: '#f8f9fa' }}>
        <div className="container">
          <h2 className="section-title">Why Choose Zammy Store?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '40px' }}>
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '3rem', color: '#6a11cb', marginBottom: '15px' }}>🚚</div>
              <h3>Fast Delivery</h3>
              <p>We deliver products to your doorstep within 2-3 business days.</p>
            </div>
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '3rem', color: '#6a11cb', marginBottom: '15px' }}>💎</div>
              <h3>Quality Products</h3>
              <p>All our products are carefully selected for their quality and durability.</p>
            </div>
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '3rem', color: '#6a11cb', marginBottom: '15px' }}>🔒</div>
              <h3>Secure Payment</h3>
              <p>We use the latest encryption technology to keep your payment details safe.</p>
            </div>
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '3rem', color: '#6a11cb', marginBottom: '15px' }}>📞</div>
              <h3>24/7 Support</h3>
              <p>Our customer support team is available round the clock to assist you.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <h2 className="section-title">New Arrivals</h2>
          <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 40px' }}>
            Check out our latest products that have just arrived. These items are trending and selling fast!
          </p>
          {loading ? (
            <div className="loading">Loading products...</div>
          ) : (
            <div className="products-grid">
              {featuredProducts.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;