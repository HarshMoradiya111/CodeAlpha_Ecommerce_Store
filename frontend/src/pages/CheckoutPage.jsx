import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function CheckoutPage() {
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { items, subtotal, clearCart } = useCart();
  const { token, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!items.length) {
      setError('Your cart is empty.');
      return;
    }

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
        address,
      };

      await apiRequest('/api/orders', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      clearCart();
      navigate('/orders');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="checkout-layout">
      <form className="form-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Checkout</p>
        <h1>Complete your order</h1>
        <p className="intro">Signed in as {user?.name || 'guest'}.</p>

        <label>
          Shipping address
          <textarea
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            rows="5"
            placeholder="Street, city, state, ZIP"
            required
          />
        </label>

        <div className="summary-row total">
          <span>Order total</span>
          <strong>${subtotal.toFixed(2)}</strong>
        </div>

        {error ? <div className="notice-card error">{error}</div> : null}

        <button className="primary-button" type="submit" disabled={submitting}>
          {submitting ? 'Placing order...' : 'Place order'}
        </button>
      </form>

      <aside className="summary-card">
        <p className="eyebrow">Review</p>
        {items.length ? (
          items.map((item) => (
            <div key={item.productId} className="summary-row">
              <span>
                {item.name} x {item.quantity}
              </span>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))
        ) : (
          <div className="notice-card">No items in cart.</div>
        )}
        <Link className="secondary-button full-width" to="/cart">
          Back to cart
        </Link>
      </aside>
    </section>
  );
}

export default CheckoutPage;