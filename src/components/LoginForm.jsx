import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function LoginForm() {
  const { loginUser } = useContext(AppContext);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function validate() {
    if (!form.email.trim() || !form.password.trim()) return 'Todos los campos son obligatorios.';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(form.email)) return 'Correo con formato inválido.';
    return '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const v = validate();
    if (v) return setError(v);

    const result = loginUser({ email: form.email.trim(), password: form.password });
    if (result && result.error) setError(result.error);
    else {
      setSuccess('Inicio de sesión correcto.');
      setForm({ email: '', password: '' });
    }
  }

  return (
    <section aria-labelledby="login-heading" className="form-section">
      <h2 id="login-heading">Acceso a Usuarios</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="logEmail">Correo electrónico</label>
        <input id="logEmail" name="email" type="email" value={form.email} onChange={handleChange} />

        <label htmlFor="logPassword">Contraseña</label>
        <input id="logPassword" name="password" type="password" value={form.password} onChange={handleChange} />

        {error && <div className="error-msg" role="alert">{error}</div>}
        {success && <div className="success-msg" role="status">{success}</div>}

        <button type="submit" className="btn btn-outline">Iniciar sesión</button>
      </form>
    </section>
  );
}
