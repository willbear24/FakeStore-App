//Let's import a bunch of products from the fakestore API using the ProductCard component. We will use the useEffect hook to fetch the products from the API and store them in a state variable. We will then map over the products and render a ProductCard for each product. We will also add a search bar to filter the products by title. The search bar will be a controlled component that updates the state variable for the search query. We will then filter the products based on the search query before mapping over them to render the ProductCards. We will use Bootstrap for styling and layout. The products will be displayed in a responsive grid layout using Bootstrap's grid system. Each ProductCard will be displayed in a column that adjusts its width based on the screen size. We will also add a loading state to show a spinner while the products are being fetched from the API. If there is an error fetching the products, we will display an error message to the user.

import { useState, useEffect } from 'react';
import ProductCard from './ProductCard.jsx';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="mt-3">
        Error: {error}
      </Alert>
    );
  }

  return (
    <div className="container mt-4">
      <div className="mb-3">
        <input
          type="search"
          className="form-control"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="row">
        {filteredProducts.map((product) => (
          <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 mb-4">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;