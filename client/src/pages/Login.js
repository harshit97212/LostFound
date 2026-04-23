import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="container mt-5" style={{maxWidth: 400}}>
      <h2>Login</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className="form-control mb-2" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button className="btn btn-primary w-100" type="submit">Login</button>
      </form>
      <div className="mt-2">Don't have an account? <a href="/register">Register</a></div>
    </div>
  );
}

export default Login;
