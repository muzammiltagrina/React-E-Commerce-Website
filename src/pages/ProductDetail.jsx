import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaRegStar, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import LogoSlider from '../components/LogoSlider';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="star filled" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaRegStar key={i} className="star half" />);
      } else {
        stars.push(<FaRegStar key={i} className="star" />);
      }
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <div className="loading">Loading product details...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <button onClick={() => navigate('/products')} className="btn-primary" style={{ marginTop: '20px' }}>
          <FaArrowLeft style={{ marginRight: '8px' }} /> Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail" style={{ padding: '40px 0' }}>
      <div className="container">
        <button onClick={() => navigate('/products')} className="btn-primary" style={{ marginBottom: '30px' }}>
          <FaArrowLeft style={{ marginRight: '8px' }} /> Back to Products
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
          <div>
            <img 
              src={product.image} 
              alt={product.title} 
              style={{ width: '100%', maxWidth: '400px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}
            />
          </div>

          <div>
            <h1 style={{ fontSize: '2.2rem', marginBottom: '15px' }}>{product.title}</h1>
            
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ color: '#ffc107', display: 'flex', marginRight: '10px' }}>
                {renderStars(product.rating.rate)}
              </div>
              <span>({product.rating.count} reviews)</span>
            </div>

            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#6a11cb', marginBottom: '25px' }}>
              ${product.price}
            </div>

            <p style={{ marginBottom: '30px', lineHeight: '1.8' }}>{product.description}</p>

            <div style={{ marginBottom: '25px' }}>
              <span style={{ fontWeight: 'bold', marginRight: '10px' }}>Category:</span>
              <span style={{ textTransform: 'capitalize' }}>{product.category}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
              <span style={{ fontWeight: 'bold', marginRight: '15px' }}>Quantity:</span>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '5px' }}>
                <button 
                  onClick={() => setQuantity(qty => Math.max(1, qty - 1))}
                  style={{ padding: '8px 15px', background: '#f8f9fa', border: 'none', cursor: 'pointer' }}
                >
                  -
                </button>
                <span style={{ padding: '8px 15px', minWidth: '50px', textAlign: 'center' }}>{quantity}</span>
                <button 
                  onClick={() => setQuantity(qty => qty + 1)}
                  style={{ padding: '8px 15px', background: '#f8f9fa', border: 'none', cursor: 'pointer' }}
                >
                  +
                </button>
              </div>
            </div>

            <button 
              onClick={() => {
                for (let i = 0; i < quantity; i++) {
                  addToCart(product);
                }
                alert(`${quantity} item(s) added to cart!`);
              }}
              className="btn-primary"
              style={{ padding: '15px 30px', fontSize: '1.1rem' }}
            >
              <FaShoppingCart style={{ marginRight: '10px' }} /> Add to Cart
            </button>
          </div>
        </div>
        <div style={{ marginTop: '60px' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Product Details</h2>
          <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam at mauris eu ante consectetur facilisis. 
              Phasellus efficitur, nisi ac malesuada lacinia, nisl nunc aliquet nunc, vitae aliquam nunc nisl vitae nunc.
            </p>
            <p style={{ marginTop: '15px' }}>
              Vivamus euismod, nisl vitae aliquam ultricies, nunc nisl aliquam nisl, vitae aliquam nisl nunc vitae nisl.
              Sed vitae nisl ac nunc aliquam ultricies. Nullam at mauris eu ante consectetur facilisis.
            </p>
            <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
              <li>High-quality materials</li>
              <li>30-day money-back guarantee</li>
              <li>1-year warranty included</li>
              <li>Free shipping on orders over $50</li>
            </ul>
          </div>
        </div>
        <LogoSlider />
      </div>
    </div>
  );
};

export default ProductDetail;