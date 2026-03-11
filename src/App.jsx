import {Routes, Route} from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import HomePage from './components/HomePage.jsx';
import Products from './components/Products.jsx';
import ProductDetails from './components/ProductDetails.jsx';
import NotFound from './components/NotFound.jsx';
import AddProduct from './components/AddProduct.jsx';
import Cart from './components/Cart.jsx';
import EditProduct from './components/EditProduct.jsx';

function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/products' element={<Products />} />
        <Route path='/products/:productId' element={<ProductDetails />} />
        <Route path='/add-product' element={<AddProduct />} />
        <Route path='/edit-product/:productId' element={<EditProduct />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
