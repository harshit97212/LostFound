import React, { useState, useEffect } from 'react';

function ItemForm({ onSubmit, editItem }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: '',
    status: 'lost',
    location: '',
    contact: ''
  });

  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name,
        description: editItem.description,
        category: editItem.category,
        status: editItem.status,
        location: editItem.location,
        contact: editItem.contact
      });
    } else {
      setForm({ name: '', description: '', category: '', status: 'lost', location: '', contact: '' });
    }
  }, [editItem]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(form);
    if (!editItem) setForm({ name: '', description: '', category: '', status: 'lost', location: '' });
  };

  return (
    <form className="row g-2 mb-3" onSubmit={handleSubmit}>
      <div className="col">
        <input className="form-control" name="name" placeholder="Item Name" value={form.name} onChange={handleChange} required />
      </div>
      <div className="col">
        <input className="form-control" name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
      </div>
      <div className="col">
        <input className="form-control" name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
      </div>
      <div className="col">
        <select className="form-select" name="status" value={form.status} onChange={handleChange}>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
      </div>
      <div className="col">
        <input className="form-control" name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
      </div>
      <div className="col">
        <input className="form-control" name="contact" placeholder="Contact Info" value={form.contact} onChange={handleChange} required />
      </div>
      <div className="col-auto">
        <button className="btn btn-success" type="submit">{editItem ? 'Update' : 'Add'} Item</button>
      </div>
    </form>
  );
}

export default ItemForm;
