import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api';
import { useCart } from '../context/CartContext';

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;

    async function loadProduct() {
      try {
        setLoading(true);
        const data = await apiRequest(`/api/products/${id}`);

        if (active) {
          setProduct(data);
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

    loadProduct();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="notice-card">Loading product...</div>;
  }

  if (error) {
    return <div className="notice-card error">{error}</div>;
  }

  if (!product) {
    return <div className="notice-card">Product not found.</div>;
  }

  return (
    <section className="detail-layout">
      <img className="detail-image" src={product.image} alt={product.name} />
      <div className="detail-card">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="intro">{product.description}</p>
        <div className="detail-row">
          <strong>${product.price.toFixed(2)}</strong>
          <span>{product.stock} items available</span>
        </div>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => addToCart(product)}>
            Add to cart
          </button>
          <Link className="secondary-button" to="/cart">
            Go to cart
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductPage;