import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import cart from 'bootstrap-icons/icons/cart.svg';
import Button from 'react-bootstrap/Button';
import '../CSS/NavBar.css';

function NavBar() {
  const getCartCount = () => {
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    return items.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  const [cartCount, setCartCount] = useState(getCartCount());

  useEffect(() => {
    const refreshCartCount = () => setCartCount(getCartCount());

    window.addEventListener('cartUpdated', refreshCartCount);
    window.addEventListener('storage', refreshCartCount);

    return () => {
      window.removeEventListener('cartUpdated', refreshCartCount);
      window.removeEventListener('storage', refreshCartCount);
    };
  }, []);

  return (
    <Navbar expand="lg" className="p-3 custom-navbar shadow-sm sticky-top">
      <Navbar.Brand as={NavLink} to="/" className="fw-bold nav-brand">FakeStore</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto flex-column flex-lg-row align-items-center text-center text-lg-start w-100">
          <Nav.Link as={NavLink} to="/" className="nav-item-link">Home</Nav.Link>
          <Nav.Link as={NavLink} to="/products" className="nav-item-link">Product Listing</Nav.Link>
          <Nav.Link as={NavLink} to="/add-product" className="nav-item-link">Add Product</Nav.Link>
        </Nav>
      </Navbar.Collapse>

      <Button variant="outline-dark" as={NavLink} to="/cart" className="cart-btn ms-3 position-relative">
        <img src={cart} alt="Cart" width="20" height="20" className="cart-icon" />
        {cartCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {cartCount}
          </span>
        )}
      </Button>
    </Navbar>
  );
}

export default NavBar;