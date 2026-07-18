import { BrowserRouter, Link, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AuthPage from './pages/AuthPage';
import OrdersPage from './pages/OrdersPage';

function Shell({ children }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          CodeAlpha Store
        </Link>
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/cart">Cart ({totalItems})</NavLink>
          <NavLink to="/orders">Orders</NavLink>
        </nav>
        <div className="auth-links">
          {isAuthenticated ? (
            <>
              <span className="user-chip">{user?.name}</span>
              <button className="secondary-button compact" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="secondary-button compact" to="/login">
                Login
              </Link>
              <Link className="primary-button compact" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="page-shell">{children}</main>
    </div>
  );
}

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Shell>
            <HomePage />
          </Shell>
        }
      />
      <Route
        path="/product/:id"
        element={
          <Shell>
            <ProductPage />
          </Shell>
        }
      />
      <Route
        path="/cart"
        element={
          <Shell>
            <CartPage />
          </Shell>
        }
      />
      <Route
        path="/checkout"
        element={
          <Shell>
            <RequireAuth>
              <CheckoutPage />
            </RequireAuth>
          </Shell>
        }
      />
      <Route
        path="/orders"
        element={
          <Shell>
            <RequireAuth>
              <OrdersPage />
            </RequireAuth>
          </Shell>
        }
      />
      <Route
        path="/login"
        element={
          <Shell>
            <AuthPage />
          </Shell>
        }
      />
      <Route
        path="/register"
        element={
          <Shell>
            <AuthPage />
          </Shell>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
