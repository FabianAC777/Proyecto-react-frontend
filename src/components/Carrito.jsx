import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Trash2, ShoppingBag, Plus, Minus, CreditCard } from 'lucide-react';

const CartDrawer = () => {
  const {
    cartItems,
    cartTotal,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
    addToast
  } = useContext(AppContext);

  // Cálculo dinámico de envío (Gratis sobre CLP 150.000)
  const shippingCost = cartTotal >= 150000 || cartTotal === 0 ? 0 : 15000;
  const estimatedTax = cartTotal * 0.19; // 19% IVA
  const orderTotal = cartTotal + shippingCost + estimatedTax;

  const formatPriceCLP = (value) => {
    const v = Number(value) || 0;
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      currencyDisplay: 'code',
      maximumFractionDigits: 0
    }).format(v);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    // Simulación del proceso de pago
    addToast('¡Compra procesada con éxito! Tu pedido está en camino.', 'success');
    clearCart();
    setCartOpen(false);
  };

  return (
    <div
      className={`cart-overlay ${cartOpen ? 'open' : ''}`}
      onClick={() => setCartOpen(false)}
    >
      <div
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()} // Evita el cierre al hacer clic dentro
        id="cart-drawer-panel"
      >
        {/* Encabezado */}
        <div className="cart-drawer-header">
          <div className="cart-drawer-title">
            <ShoppingBag size={20} />
            <h2>Tu Carrito ({cartItems.reduce((acc, curr) => acc + curr.quantity, 0)})</h2>
          </div>
          <button
            className="close-drawer-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            id="close-cart-btn"
          >
            <X size={20} />
          </button>
        </div>

        {/* Item del carro */}
        <div className="cart-items-container">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item" id={`cart-item-${item.id}`}>
                <img
                  src={item.image || '../assets/Sin_Imagen.png'}
                  alt={item.name}
                  className="cart-item-img"
                />
                <div className="cart-item-details">
                  <div>
                    <h4 className="cart-item-name">{item.name}</h4>
                    <span className="cart-item-price">{formatPriceCLP(item.price)}</span>
                  </div>
                  
                  <div className="cart-item-controls">
                    {/* modificar cantidad */}
                    <div className="qty-selector">
                      <button
                        className="qty-btn"
                        onClick={() => updateCartQty(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        id={`dec-qty-${item.id}`}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="qty-val">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => updateCartQty(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        id={`inc-qty-${item.id}`}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Eliminar item */}
                    <button
                      className="remove-cart-item-btn"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      id={`remove-item-${item.id}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="cart-empty-state">
              <ShoppingBag className="cart-empty-icon" />
              <h3>Tu carrito está vacío</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                ¡Añade productos de la tienda para comenzar a comprar!
              </p>
              <button
                className="btn-secondary"
                style={{ marginTop: '1rem' }}
                onClick={() => setCartOpen(false)}
              >
                Volver a la Tienda
              </button>
            </div>
          )}
        </div>

        {/* Resumen carro */}
        {cartItems.length > 0 && (
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPriceCLP(cartTotal)}</span>
            </div>
            <div className="summary-row">
              <span>Envío</span>
              <span>
                {shippingCost === 0 ? (
                  <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>Gratis</span>
                ) : (
                  formatPriceCLP(shippingCost)
                )}
              </span>
            </div>
            <div className="summary-row">
              <span>Impuestos (19%)</span>
              <span>{formatPriceCLP(estimatedTax)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatPriceCLP(orderTotal)}</span>
            </div>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
              id="checkout-btn"
            >
              <CreditCard size={18} />
              <span>Proceder al Pago</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
