import React, { useState } from 'react';
import RegistrationForm from './RegistrationForm';
import LoginForm from './LoginForm';
import ContactForm from './ContactForm';

export default function FormsMenu() {
  const [tab, setTab] = useState('register');

  return (
    <section aria-labelledby="forms-heading" className="forms-menu">
      <h2 id="forms-heading">Únete a la Comunidad</h2>

      <nav role="tablist" aria-label="Formularios de usuario" className="forms-tabs">
        <button
          role="tab"
          aria-selected={tab === 'register'}
          aria-controls="panel-register"
          id="tab-register"
          className={tab === 'register' ? 'active' : ''}
          onClick={() => setTab('register')}
        >
          Registro
        </button>

        <button
          role="tab"
          aria-selected={tab === 'login'}
          aria-controls="panel-login"
          id="tab-login"
          className={tab === 'login' ? 'active' : ''}
          onClick={() => setTab('login')}
        >
          Login
        </button>

        <button
          role="tab"
          aria-selected={tab === 'contact'}
          aria-controls="panel-contact"
          id="tab-contact"
          className={tab === 'contact' ? 'active' : ''}
          onClick={() => setTab('contact')}
        >
          Contacto
        </button>
      </nav>

      <div className="forms-panels">
        <div
          id="panel-register"
          role="tabpanel"
          aria-labelledby="tab-register"
          hidden={tab !== 'register'}
        >
          {tab === 'register' && <RegistrationForm />}
        </div>

        <div
          id="panel-login"
          role="tabpanel"
          aria-labelledby="tab-login"
          hidden={tab !== 'login'}
        >
          {tab === 'login' && <LoginForm />}
        </div>

        <div
          id="panel-contact"
          role="tabpanel"
          aria-labelledby="tab-contact"
          hidden={tab !== 'contact'}
        >
          {tab === 'contact' && <ContactForm />}
        </div>
      </div>
    </section>
  );
}
