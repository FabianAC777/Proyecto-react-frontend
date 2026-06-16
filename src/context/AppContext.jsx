import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const INITIAL_PRODUCTS = [
  {
    id: '1',
    name: 'Teclado Mecánico CyberGlow',
    description: 'Teclado mecánico con interruptores lineales silenciosos y retroiluminación RGB dinámica personalizable.',
    price: 54000,
    category: 'Accesorios',
    image: '../src/assets/Teclado_Mecánico_CyberGlow.jpg'
  },
  {
    id: '2',
    name: 'Auriculares Inalámbricos SoundAura',
    description: 'Auriculares de diadema con cancelación activa de ruido premium y hasta 40 horas de reproducción continua.',
    price: 95000,
    category: 'Audio',
    image: '../src/assets/Auriculares_Inalambricos_SoundAura.jpg'
  },
  {
    id: '3',
    name: 'Smartwatch NeoPulse Pro',
    description: 'Reloj inteligente con monitor de frecuencia cardíaca, sensor de oxígeno en sangre y pantalla AMOLED siempre encendida.',
    price: 189000,
    category: 'Wearables',
    image: '../src/assets/Smartwatch_NeoPulse.jpg'
  },
  {
    id: '4',
    name: 'Cámara Mirrorless Lumina 4K',
    description: 'Cámara compacta de lentes intercambiables con grabación de video a 4K 60fps y autoenfoque inteligente por IA.',
    price: 89900,
    category: 'Cámaras',
    image: '../src/assets/Camara_Mirrorless.jpg'
  },
  {
    id: '5',
    name: 'Cargador Inalámbrico Múltiple 3-en-1',
    description: 'Estación de carga rápida inalámbrica de 15W para smartphone, smartwatch y auriculares simultáneamente.',
    price: 45990,
    category: 'Accesorios',
    image: '../src/assets/Cargador_Inalambrico_Multiple.jpg'
  }
];

export const AppProvider = ({ children }) => {
  // Cargar productos desde localStorage o usar valores por defecto
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('react_crud_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  // Cargar carrito desde localStorage o iniciar vacío
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('react_shopping_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Estado de la UI
  const [activeTab, setActiveTab] = useState('store'); // 'store' | 'admin'
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Sincronizar productos con localStorage
  useEffect(() => {
    localStorage.setItem('react_crud_products', JSON.stringify(products));
  }, [products]);

  // Sincronizar carrito con localStorage
  useEffect(() => {
    localStorage.setItem('react_shopping_cart', JSON.stringify(cart));
  }, [cart]);

  // Helper de notificaciones (toasts)
  const addToast = (message, type = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Acciones CRUD de productos
  const addProduct = (newProduct) => {
    const productWithId = {
      ...newProduct,
      id: Date.now().toString(),
      price: parseFloat(newProduct.price)
    };
    setProducts((prev) => [productWithId, ...prev]);
    addToast(`Producto "${newProduct.name}" agregado con éxito`);
  };

  const updateProduct = (updatedProduct) => {
    const parsedProduct = {
      ...updatedProduct,
      price: parseFloat(updatedProduct.price)
    };
    setProducts((prev) =>
      prev.map((p) => (p.id === parsedProduct.id ? parsedProduct : p))
    );
    addToast(`Producto "${updatedProduct.name}" actualizado con éxito`);
  };

  const deleteProduct = (id) => {
    const productToDelete = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // Eliminar del carrito si estaba presente
    setCart((prev) => prev.filter((item) => item.id !== id));
    if (productToDelete) {
      addToast(`Producto "${productToDelete.name}" eliminado`, 'error');
    }
  };

  // Shopping Cart Actions
  const addToCart = (id) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        addToast(`Incrementado: ${product.name} en el carrito`);
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      addToast(`Agregado al carrito: ${product.name}`);
      return [...prev, { id, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    const product = products.find((p) => p.id === id);
    setCart((prev) => prev.filter((item) => item.id !== id));
    if (product) {
      addToast(`Removido del carrito: ${product.name}`, 'error');
    }
  };

  const updateCartQty = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    addToast('Carrito vaciado con éxito');
  };

  // Items del carrito con detalles del producto resueltos
  const cartItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      return {
        ...product,
        quantity: item.quantity
      };
    })
    .filter(Boolean);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        products,
        cartItems,
        cartCount,
        cartTotal,
        activeTab,
        setActiveTab,
        cartOpen,
        setCartOpen,
        toasts,
        addToast,
        addProduct,
        updateProduct,
        deleteProduct,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
