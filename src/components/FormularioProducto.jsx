import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Image as ImageIcon } from 'lucide-react';

const ProductFormModal = ({ isOpen, onClose, editingProduct }) => {
  const { addProduct, updateProduct } = useContext(AppContext);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Accesorios',
    price: '',
    image: '',
    description: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        id: editingProduct.id,
        name: editingProduct.name,
        category: editingProduct.category || 'Accesorios',
        price: editingProduct.price.toString(),
        image: editingProduct.image || '',
        description: editingProduct.description || ''
      });
    } else {
      setFormData({
        name: '',
        category: 'Accesorios',
        price: '',
        image: '',
        description: ''
      });
    }
    setErrors({});
  }, [editingProduct, isOpen]);

  // Manejar tecla ESC para cerrar modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Limpiar errores del campo mientras el usuario escribe
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio';
    if (!formData.category.trim()) newErrors.category = 'La categoría es obligatoria';
    
    const parsedPrice = parseFloat(formData.price);
    if (!formData.price) {
      newErrors.price = 'El precio es obligatorio';
    } else if (isNaN(parsedPrice) || parsedPrice <= 0) {
      newErrors.price = 'El precio debe ser un número positivo';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es obligatoria';
    } else if (formData.description.length < 10) {
      newErrors.description = 'La descripción debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editingProduct) {
      updateProduct(formData);
    } else {
      addProduct(formData);
    }
    onClose();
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

  if (!isOpen) return null;

  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      onClick={onClose}
    >
      <div
        className="modal-container"
          onClick={(e) => e.stopPropagation()} // Evitar cierre al hacer clic dentro
        id="product-form-modal"
      >
          {/* Encabezado del Modal */}
        <div className="modal-header">
          <h3>{editingProduct ? 'Editar Producto' : 'Añadir Nuevo Producto'}</h3>
          <button
            className="close-modal-btn"
            onClick={onClose}
            aria-label="Close modal"
            id="close-modal-btn"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cuerpo del Modal / Formulario */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Vista previa de imagen en vivo */}
            <div className="image-preview-box">
              {formData.image ? (
                <img
                  src={formData.image}
                  alt="Vista previa del producto"
                  className="image-preview-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                  <ImageIcon size={32} />
                  <span>Sin Imagen</span>
                </div>
              )}
            </div>

            {/* nombre producto */}
            <div className="form-group">
              <label htmlFor="name-input">Nombre del Producto</label>
              <input
                type="text"
                id="name-input"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ej. Ratón Inalámbrico UltraClick"
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && <span style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 600 }}>{errors.name}</span>}
            </div>

            {/* Precio y categoria */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price-input">Precio (CLP)</label>
                <input
                  type="number"
                  step="1"
                  id="price-input"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Ej. 49990"
                  className={errors.price ? 'input-error' : ''}
                />
                {errors.price ? (
                  <span style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 600 }}>{errors.price}</span>
                ) : (
                  formData.price && !isNaN(parseFloat(formData.price)) && (
                    <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>
                      Vista previa: {formatPriceCLP(parseFloat(formData.price))}
                    </span>
                  )
                )}
              </div>

              <div className="form-group">
                <label htmlFor="category-select">Categoría</label>
                <select
                  id="category-select"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="Accesorios">Accesorios</option>
                  <option value="Audio">Audio</option>
                  <option value="Wearables">Wearables</option>
                  <option value="Cámaras">Cámaras</option>
                  <option value="Computación">Computación</option>
                  <option value="Otros">Otros</option>
                </select>
              </div>
            </div>

            {/* Imagen URL */}
            <div className="form-group">
              <label htmlFor="image-input">URL de la Imagen</label>
              <input
                type="url"
                id="image-input"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://ejemplo.com/imagen.jpg"
              />
              <span style={{ color: 'var(--text-dim)', fontSize: '0.7rem' }}>
                Tip: Deja en blanco para usar una imagen por defecto de alta calidad.
              </span>
            </div>

            {/* Descripcion */}
            <div className="form-group">
              <label htmlFor="description-input">Descripción</label>
              <textarea
                id="description-input"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Escribe los detalles y características del producto..."
                className={errors.description ? 'input-error' : ''}
              />
              {errors.description && (
                <span style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 600 }}>{errors.description}</span>
              )}
            </div>
          </div>

          {/* footer */}
          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              id="cancel-form-btn"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-submit"
              id="submit-form-btn"
            >
              {editingProduct ? 'Guardar Cambios' : 'Añadir Producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductFormModal;
