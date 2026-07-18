import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { token, user, isAuthenticated } = useAuth();

  useEffect(() => {
    let active = true;

    async function loadOrders() {
      if (!isAuthenticated || !user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await apiRequest(`/api/orders/${user.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (active) {
          setOrders(data);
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

    loadOrders();

    return () => {
      active = false;
    };
  }, [isAuthenticated, token, user]);

  if (!isAuthenticated) {
    return (
      <div className="notice-card">
        Please <Link to="/login">log in</Link> to view your order history.
      </div>
    );
  }

  if (loading) {
    return <div className="notice-card">Loading orders...</div>;
  }

  if (error) {
    return <div className="notice-card error">{error}</div>;
  }

  return (
    <section>
      <div className="section-header">
        <div>
          <p className="eyebrow">Orders</p>
          <h2>Order history</h2>
        </div>
      </div>

      {!orders.length ? <div className="notice-card">No orders placed yet.</div> : null}

      <div className="stack-list">
        {orders.map((order) => (
          <article key={order._id} className="order-card">
            <div className="summary-row">
              <strong>Order #{order._id.slice(-6).toUpperCase()}</strong>
              <span>{order.status}</span>
            </div>
            <div className="summary-row">
              <span>{order.items.length} items</span>
              <strong>${order.total.toFixed(2)}</strong>
            </div>
            <p className="muted-copy">{order.address}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default OrdersPage;