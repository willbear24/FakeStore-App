//This will be a cart page that will add items to the cart and display them in a list. It will also have a button to remove items from the cart. We will be using the FakeStore API to simulate the cart functionality.
import { useEffect, useState } from 'react';
import { Button, ListGroup } from 'react-bootstrap';

function Cart() {
  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  });

  useEffect(() => {
    const refreshCart = () => {
      setCartItems(JSON.parse(localStorage.getItem('cart') || '[]'));
    };

    window.addEventListener('cartUpdated', refreshCart);
    window.addEventListener('storage', refreshCart);

    return () => {
      window.removeEventListener('cartUpdated', refreshCart);
      window.removeEventListener('storage', refreshCart);
    };
  }, []);

  const handleRemoveItem = (itemId) => {
    const updated = cartItems.filter((item) => item.id !== itemId);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cartUpdated')); // notify NavBar badge
  };

  return (
    <div className="container mt-4">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ListGroup>
          {cartItems.map((item) => (
            <ListGroup.Item
              key={item.id}
              className="d-flex justify-content-between align-items-center"
            >
              <div className="d-flex align-items-center gap-3">
                <img
                  src={item.image}
                  alt={item.title}
                  width="48"
                  height="48"
                  style={{ objectFit: 'contain' }}
                />
                <div>
                  <div className="fw-semibold">{item.title}</div>
                  <div className="text-muted">${Number(item.price).toFixed(2)}</div>
                </div>
              </div>

              <Button variant="danger" onClick={() => handleRemoveItem(item.id)}>
                Remove
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
}

export default Cart;