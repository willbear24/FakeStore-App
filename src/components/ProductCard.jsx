import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const handleAddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = existingCart.find((item) => item.id === product.id);

    let updatedCart;
    if (existingItem) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...existingCart, { ...product, quantity: 1 }];
    }

    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated')); // added
  };

  return (
    <div className="card h-100 justify-content-between bg-light border-0 shadow-sm rounded-3">
      <img src={product.image} className="card-img-top p-3" alt={product.title} />
      <div className="card-body d-flex flex-column">
        <div className="mt-auto">
          <h5 className="card-title mb-2">{product.title}</h5>
          <p className="card-text mb-3">${product.price}</p>

          <Link to={`/products/${product.id}`} className="btn btn-outline-dark me-2">
            View Details
          </Link>

          <button className="btn btn-outline-success" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;