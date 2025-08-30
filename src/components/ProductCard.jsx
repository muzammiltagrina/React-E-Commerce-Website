import { Link } from 'react-router-dom';
import { FaStar, FaRegStar, FaShoppingCart } from 'react-icons/fa';

const ProductCard = ({ product, addToCart }) => {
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

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        <div className="product-overlay">
          <button 
            className="btn-primary" 
            onClick={() => addToCart(product)}
            style={{ padding: '10px 20px' }}
          >
            <FaShoppingCart style={{ marginRight: '8px' }} />
            Add to Cart
          </button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title.length > 50 ? `${product.title.substring(0, 50)}...` : product.title}</h3>
        <div className="product-rating">
          <div className="stars">
            {renderStars(product.rating.rate)}
          </div>
          <span>({product.rating.count})</span>
        </div>
        <div className="product-price">${product.price}</div>
        <Link to={`/product/${product.id}`} className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;