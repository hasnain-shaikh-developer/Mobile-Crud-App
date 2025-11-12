import React, { useState, useEffect } from 'react';

function MobileForm({ onSubmit, initialData }) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setBrand(initialData.brand);
      setPrice(initialData.price);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !brand || !price) return;
    onSubmit({
      name,
      brand,
      price
    });
    setName('');
    setBrand('');
    setPrice('');
  };

  return (
    <form className="mobile-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter mobile name"
        />
      </div>
      <div className="form-group">
        <label>Brand:</label>
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Enter brand"
        />
      </div>
      <div className="form-group">
        <label>Price:</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price"
        />
      </div>
      <button type="submit" className="submit-btn">
        {initialData ? 'Update Mobile' : 'Add Mobile'}
      </button>
    </form>
  );
}

export default MobileForm;
