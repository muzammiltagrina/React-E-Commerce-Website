import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Summer Collection 2023",
      description: "Discover the latest trends in fashion with our exclusive summer collection",
      image: "https://media.gq.com/photos/684c8122acad90b7e2af2cae/master/w_1600,c_limit/summer-shop-4.jpg",
      buttonText: "Summer 2025 Sale Shop Now",
      link: "/products"
    },
    {
      id: 2,
      title: "Electronics Sale",
      description: "Up to 50% off on all electronics. Limited time offer!",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
      buttonText: "Best Electronics Deals For You",
      link: "/products?category=electronics"
    },
    {
      id: 3,
      title: "New Arrivals",
      description: "Check out our newest products before anyone else",
      image: "https://media.gq-magazine.co.uk/photos/67d2cf99edfd51f845ddbd8c/16:9/w_1600,c_limit/Severance-fashion.jpg",
      buttonText: "Explore Our New Arrivals",
      link: "/products?new=true"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="slide-content">
            <h2>{slide.title}</h2>
            <p>{slide.description}</p>
            <Link to={slide.link} className="btn-primary">
              {slide.buttonText}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroSlider;