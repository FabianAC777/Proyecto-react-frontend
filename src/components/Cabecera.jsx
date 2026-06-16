import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { ShoppingBag, ShoppingCart, Settings, Store as StoreIcon, Home } from 'lucide-react';

const Header = () => {
  const { activeTab, setActiveTab, cartCount, setCartOpen } = useContext(AppContext);

  return (
    <header className="header-wrapper">
      <div className="header-container">
        {/* logo*/}
        <div className="logo-section" onClick={() => setActiveTab('store')}>
          <ShoppingBag className="logo-icon" size={24} />
          <span>InacapShop</span>
        </div>

        {/* navegador */}
        <nav className="nav-tabs">
          <button
            className={`tab-btn ${activeTab === 'landing' ? 'active' : ''}`}
            onClick={() => setActiveTab('landing')}
            id="tab-landing-btn"
          >
            <Home size={18} />
            <span>Landing</span>
          </button>

          <button
            className={`tab-btn ${activeTab === 'store' ? 'active' : ''}`}
            onClick={() => setActiveTab('store')}
            id="tab-store-btn"
          >
            <StoreIcon size={18} />
            <span>Tienda</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => setActiveTab('admin')}
            id="tab-admin-btn"
          >
            <Settings size={18} />
            <span>Administrador</span>
          </button>
        </nav>

        {/* acciones */}
        <div className="header-actions">
          <button
            className="cart-toggle-btn"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping cart"
            id="cart-toggle-btn"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="cart-count-badge">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
