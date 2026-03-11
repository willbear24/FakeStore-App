function HomePage() {
  return (
    <div
      className="d-flex justify-content-center align-items-center text-white flex-column"
      style={{
        minHeight: 'calc(100vh + 80px)',
        marginTop: '-80px',
        paddingTop: '80px',
        backgroundImage:
          'linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0, 0, 0, 0)), url("https://images.pexels.com/photos/5705478/pexels-photo-5705478.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <h1 className="mb-3">Welcome to the FakeStore</h1>
      <p>Your one-stop shop for all your fake shopping needs</p>

      <a href="/products" className="btn btn-light mt-3 fw-medium">
        Browse Products
      </a>
    </div>
  );
}

export default HomePage;
