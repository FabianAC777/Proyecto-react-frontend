import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"'\/]/g, (s) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '/': '&#47;'
  }[s]));
}

export default function RegistrationForm() {
  const { addUser } = useContext(AppContext);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      return 'Todos los campos son obligatorios.';
    }
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(form.email)) return 'Correo con formato inválido.';
    if (form.password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
    return '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const v = validate();
    if (v) return setError(v);

    // sanitize before sending to context/backend
    const safe = {
      name: escapeHtml(form.name.trim()),
      email: escapeHtml(form.email.trim()),
      password: form.password // password not escaped here; hashing must be server-side
    };

    const ok = addUser(safe);
    if (ok && ok.error) {
      setError(ok.error);
    } else {
      setSuccess('Registro exitoso.');
      setForm({ name: '', email: '', password: '' });
    }
  }

  return (
    <section aria-labelledby="registro-heading" className="form-section">
      <h2 id="registro-heading">Registro de Nuevo Usuario</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="regName">Nombre completo</label>
        <input id="regName" name="name" value={form.name} onChange={handleChange} maxLength={80} />

        <label htmlFor="regEmail">Correo electrónico</label>
        <input id="regEmail" name="email" type="email" value={form.email} onChange={handleChange} maxLength={254} />

        <label htmlFor="regPassword">Contraseña</label>
        <input id="regPassword" name="password" type="password" value={form.password} onChange={handleChange} maxLength={128} />

        {error && <div className="error-msg" role="alert">{error}</div>}
        {success && <div className="success-msg" role="status">{success}</div>}

        <button type="submit" className="btn btn-primary">Inscribirse</button>
      </form>
    </section>
  );
}
