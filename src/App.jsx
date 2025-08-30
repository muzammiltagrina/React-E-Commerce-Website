import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <Router>
      <div className="App">
        <Navbar 
          cartItems={cartItems} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
        />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/products" 
              element={
                <Products 
                  searchTerm={searchTerm} 
                  addToCart={addToCart} 
                />
              } 
            />
            <Route 
              path="/product/:id" 
              element={
                <ProductDetail 
                  addToCart={addToCart} 
                />
              } 
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;