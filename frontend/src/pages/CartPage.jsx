import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  return (
    <section>
      <div className="section-header">
        <div>
          <p className="eyebrow">Cart</p>
          <h2>Your selected items</h2>
        </div>
        <Link className="secondary-button" to="/checkout">
          Checkout
        </Link>
      </div>

      {!items.length ? (
        <div className="notice-card">
          Your cart is empty. <Link to="/">Browse products</Link>.
        </div>
      ) : null}

      <div className="cart-grid">
        <div className="cart-list">
          {items.map((item) => (
            <article key={item.productId} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)}</p>
                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.productId, Math.max(item.quantity - 1, 0))}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.productId, Math.min(item.quantity + 1, item.stock))
                    }
                  >
                    +
                  </button>
                </div>
              </div>
              <button className="text-button" type="button" onClick={() => removeFromCart(item.productId)}>
                Remove
              </button>
            </article>
          ))}
        </div>

        <aside className="summary-card">
          <p className="eyebrow">Summary</p>
          <div className="summary-row">
            <span>Items</span>
            <strong>{items.reduce((sum, item) => sum + item.quantity, 0)}</strong>
          </div>
          <div className="summary-row total">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <Link className="primary-button full-width" to="/checkout">
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default CartPage;