import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Plus, Edit2, Trash2, Search, Package, AlertCircle } from 'lucide-react';
import ProductFormModal from './FormularioProducto';

const AdminCrud = () => {
  const { products, deleteProduct } = useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState('');
  
  // estados
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Filtrar productos por nombre o categoría para mayor 
  const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase();
    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar el producto "${name}"?`)) {
      deleteProduct(id);
    }
  };

  const formatPriceCLP = (value) => {
    const v = Number(value) || 0;
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      currencyDisplay: 'code',
      maximumFractionDigits: 0
    }).format(v);
  };

  return (
    <div className="admin-container">
        {/* Barra superior del panel */}
      <div className="admin-header">
        <div className="admin-title-section">
          <h2>Panel de Administración</h2>
          <p>Crea, edita o elimina productos del catálogo general.</p>
        </div>
        
        <button
          className="add-product-btn"
          onClick={handleOpenAddModal}
          id="add-product-btn"
        >
          <Plus size={18} />
          <span>Añadir Producto</span>
        </button>
      </div>

      {/* Búsqueda / Filtros (CRUD) */}
      <div className="store-filters">
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre o categoría..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="admin-search-input"
          />
        </div>
      </div>

      {/* Catálogo de Productos (CRUD) */}
      <div className="crud-grid">
        {filteredProducts.length > 0 ? (
          <div className="crud-table-wrapper">
            <table className="crud-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th style={{ textAlign: 'right' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} id={`admin-product-row-${product.id}`}>
                    <td>
                      <div className="crud-product-cell">
                        <img
                          src={product.image || '../assets/Sin_Imagen.png'}
                          alt={product.name}
                          className="crud-product-img"
                          onError={(e) => {
                            e.target.src = '../assets/Sin_Imagen.png';
                          }}
                        />
                        <div>
                          <div className="crud-product-name">{product.name}</div>
                          <div className="crud-product-desc" title={product.description}>
                            {product.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="crud-badge category">{product.category}</span>
                    </td>
                    <td>
                      <span className="crud-price">{formatPriceCLP(product.price)}</span>
                    </td>
                    <td>
                      <div className="crud-actions" style={{ justifyContent: 'flex-end' }}>
                        <button
                          className="action-btn edit"
                          onClick={() => handleOpenEditModal(product)}
                          aria-label={`Editar ${product.name}`}
                          id={`edit-btn-${product.id}`}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="action-btn delete"
                          onClick={() => handleDelete(product.id, product.name)}
                          aria-label={`Eliminar ${product.name}`}
                          id={`delete-btn-${product.id}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="cart-empty-state" style={{ padding: '4rem 1.5rem', minHeight: '300px' }}>
            {products.length === 0 ? (
              <>
                <Package className="cart-empty-icon" />
                <h3>No hay productos en el inventario</h3>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                  El catálogo está vacío. ¡Haz clic en "Añadir Producto" para comenzar!
                </p>
                <button
                  className="add-product-btn"
                  style={{ marginTop: '1rem' }}
                  onClick={handleOpenAddModal}
                >
                  <Plus size={18} />
                  <span>Añadir Primer Producto</span>
                </button>
              </>
            ) : (
              <>
                <AlertCircle className="cart-empty-icon" />
                <h3>No se encontraron resultados</h3>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                  No hay productos coincidentes con tu búsqueda.
                </p>
                <button
                  className="btn-secondary"
                  style={{ marginTop: '1rem' }}
                  onClick={() => setSearchQuery('')}
                >
                  Limpiar Búsqueda
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* contenedor modal */}
      <ProductFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        editingProduct={editingProduct}
      />
    </div>
  );
};

export default AdminCrud;
