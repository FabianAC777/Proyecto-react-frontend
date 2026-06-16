import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"'\/]/g, (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '/': '&#47;' }[s]));
}

export default function ContactForm() {
  const { addContact } = useContext(AppContext);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return 'Todos los campos son obligatorios.';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(form.email)) return 'Correo con formato inválido.';
    if (form.message.length > 1200) return 'Mensaje demasiado largo.';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const v = validate();
    if (v) return setError(v);

    const safe = { name: escapeHtml(form.name.trim()), email: escapeHtml(form.email.trim()), message: escapeHtml(form.message.trim()) };

    const res = await addContact(safe);
    if (res && res.error) setError(res.error);
    else {
      setSuccess('¡Mensaje enviado con éxito!');
      setForm({ name: '', email: '', message: '' });
    }
  }

  return (
    <section aria-labelledby="contacto-heading" className="form-section">
      <h2 id="contacto-heading">Contáctanos</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="contName">Nombre</label>
        <input id="contName" name="name" value={form.name} onChange={handleChange} />

        <label htmlFor="contEmail">Correo electrónico</label>
        <input id="contEmail" name="email" type="email" value={form.email} onChange={handleChange} />

        <label htmlFor="contMessage">Mensaje</label>
        <textarea id="contMessage" name="message" value={form.message} onChange={handleChange} rows={4} maxLength={1200} />

        {error && <div className="error-msg" role="alert">{error}</div>}
        {success && <div className="success-msg" role="status">{success}</div>}

        <button type="submit" className="btn btn-secondary">Enviar Mensaje</button>
      </form>
    </section>
  );
}
