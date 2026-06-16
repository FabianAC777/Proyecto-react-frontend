import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Search, ShoppingCart, Info, Sparkles } from 'lucide-react';

const Store = () => {
  const { products, addToCart } = useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Generar lista de categorías dinámicamente
  const categories = ['Todos', ...new Set(products.map((p) => p.category).filter(Boolean))];

  // Filtrar productos según búsqueda y categoría
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Formateador de precios en CLP (muestra el código de moneda 'CLP')
  const formatPrice = (value) => {
    const v = Number(value) || 0;
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      currencyDisplay: 'code',
      minimumFractionDigits: 0
    }).format(v);
  };

  return (
    <div className="store-container">
      {/* Banner principal de la tienda */}
      <div className="store-hero">
        <div className="hero-text">
          <h1>Equipos Premium de Próxima Generación</h1>
          <p>
            Explora nuestra colección curada de dispositivos y accesorios de alta tecnología diseñados para mejorar tu productividad y estilo de vida.
          </p>
        </div>
        <div className="hero-decor" style={{ fontSize: '3rem', opacity: 0.15, filter: 'drop-shadow(0 0 10px var(--primary))' }}>
          <Sparkles size={60} className="logo-icon" />
        </div>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="store-filters">
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="store-search-input"
          />
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de productos */}
      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article key={product.id} className="product-card" id={`product-${product.id}`}>
              <div className="product-image-container">
                <img
                  src={product.image || '../assets/Sin_Imagen.png'}
                  alt={product.name}
                  className="product-image"
                  onError={(e) => {
                    e.target.src = '../assets/Sin_Imagen.png';
                  }}
                />
                <span className="product-badge">{product.category}</span>
              </div>

              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-title">{product.name}</h3>
                <p className="product-desc">{product.description}</p>

                <div className="product-footer">
                  <div className="product-price">
                    <span>{formatPrice(product.price)}</span>
                  </div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product.id)}
                    id={`add-to-cart-${product.id}`}
                  >
                    <ShoppingCart size={16} />
                    <span>Añadir</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cart-empty-state" style={{ height: '300px' }}>
          <Info className="cart-empty-icon" />
          <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>No se encontraron productos</p>
          <p style={{ color: 'var(--text-dim)' }}>Prueba ajustando los filtros de búsqueda o categoría.</p>
          {(searchQuery || selectedCategory !== 'Todos') && (
            <button
              className="btn-secondary"
              style={{ marginTop: '0.5rem' }}
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Todos');
              }}
            >
              Restablecer Filtros
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Store;
