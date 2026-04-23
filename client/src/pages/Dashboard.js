import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ItemForm from '../components/ItemForm';

function Dashboard() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [editItem, setEditItem] = useState(null);

  const fetchItems = async (params = {}) => {
    const token = localStorage.getItem('token');
    const res = await axios.get('/api/items', { headers: { Authorization: `Bearer ${token}` }, params });
    setItems(res.data);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSearch = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const res = await axios.get('/api/items/search', { headers: { Authorization: `Bearer ${token}` }, params: { name: search, category } });
    setItems(res.data);
  };

  const handleAdd = async data => {
    const token = localStorage.getItem('token');
    await axios.post('/api/items', data, { headers: { Authorization: `Bearer ${token}` } });
    fetchItems();
  };

  const handleUpdate = async (id, data) => {
    const token = localStorage.getItem('token');
    await axios.put(`/api/items/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
    setEditItem(null);
    fetchItems();
  };

  const handleDelete = async id => {
    const token = localStorage.getItem('token');
    await axios.delete(`/api/items/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    fetchItems();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Dashboard</h2>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>
      <ItemForm onSubmit={editItem ? data => handleUpdate(editItem._id, data) : handleAdd} editItem={editItem} />
      <form className="row g-2 mb-3" onSubmit={handleSearch}>
        <div className="col">
          <input className="form-control" placeholder="Search by name" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="col">
          <input className="form-control" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
        </div>
        <div className="col-auto">
          <button className="btn btn-primary" type="submit">Search</button>
        </div>
      </form>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Category</th>
            <th>Status</th>
            <th>Location</th>
            <th>Contact</th>
            <th>User</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.description}</td>
              <td>{item.category}</td>
              <td>{item.status}</td>
              <td>{item.location}</td>
              <td>{item.contact}</td>
              <td>{item.user?.name}</td>
              <td>{new Date(item.date).toLocaleString()}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => setEditItem(item)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
