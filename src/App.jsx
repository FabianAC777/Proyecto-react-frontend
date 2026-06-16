import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Header from './components/Cabecera';
import Store from './components/Datos';
import AdminCrud from './components/AdminCrud';
import CartDrawer from './components/Carrito';
import LandingReact from './components/LandingReact';
import { CheckCircle2, XCircle } from 'lucide-react';

const MainApp = () => {
  const { activeTab, toasts } = useContext(AppContext);

  return (
    <div className="app-container">
      {/* Navegación del encabezado */}
      <Header />

      {/* Área principal según la pestaña activa */}
      <main className="main-content">
        {activeTab === 'landing' ? (
          <LandingReact />
        ) : activeTab === 'store' ? (
          <Store />
        ) : (
          <AdminCrud />
        )}
      </main>

      {/* Panel del carrito de compras */}
      <CartDrawer />

      {/* Notificaciones globales (toasts) */}
      <div className="toast-container" id="global-toasts">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`} id={`toast-${toast.id}`}>
            {toast.type === 'success' ? (
              <CheckCircle2 size={18} />
            ) : (
              <XCircle size={18} />
            )}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

export default App;
