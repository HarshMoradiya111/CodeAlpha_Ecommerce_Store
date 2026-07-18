import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import { useCart } from '../context/CartContext';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        setLoading(true);
        const data = await apiRequest('/api/products');

        if (active) {
          setProducts(data);
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="hero-card hero-surface">
        <div className="hero-copy">
          <p className="eyebrow">CodeAlpha Internship Phase 4</p>
          <h1>Storefront built for browsing, carting, and checkout.</h1>
          <p className="intro">
            The frontend now talks to the Express API, keeps cart state in local storage,
            and routes users through product, auth, and order flows.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/cart">
              View Cart
            </Link>
            <Link className="secondary-button" to="/login">
              Sign In
            </Link>
          </div>
        </div>
        <div className="hero-metrics">
          <div>
            <strong>{products.length}</strong>
            <span>Products loaded</span>
          </div>
          <div>
            <strong>JWT</strong>
            <span>Protected checkout</span>
          </div>
          <div>
            <strong>Local</strong>
            <span>Persistent cart state</span>
          </div>
        </div>
      </section>

      <section className="section-header">
        <div>
          <p className="eyebrow">Catalog</p>
          <h2>Featured products</h2>
        </div>
      </section>

      {loading ? <div className="notice-card">Loading products...</div> : null}
      {error ? <div className="notice-card error">{error}</div> : null}

      {!loading && !error ? (
        <section className="product-grid">
          {products.map((product) => (
            <article key={product._id} className="product-card">
              <Link className="product-image-link" to={`/product/${product._id}`}>
                <img className="product-image" src={product.image} alt={product.name} />
              </Link>
              <div className="product-body">
                <div className="product-meta">
                  <span>{product.category}</span>
                  <span>{product.stock} in stock</span>
                </div>
                <h3>
                  <Link to={`/product/${product._id}`}>{product.name}</Link>
                </h3>
                <p>{product.description}</p>
                <div className="product-footer">
                  <strong>${product.price.toFixed(2)}</strong>
                  <button className="primary-button compact" onClick={() => addToCart(product)}>
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}

          {!products.length ? <div className="notice-card">No products found yet.</div> : null}
        </section>
      ) : null}
    </>
  );
}

export default HomePage;