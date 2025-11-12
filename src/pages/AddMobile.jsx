import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function AddMobile({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) {
      alert('Please fill all fields');
      return;
    }

    onAdd({ id: Date.now(), name, price });
    navigate('/');
  };

  return (
    <div className='add-container'>
      <style>{`
        .add-container {
          max-width: 400px;
          margin: 50px auto;
          padding: 20px;
          background: #f5f5f5;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          text-align: center;
          font-family: Arial, sans-serif;
        }

        h3 {
          margin-bottom: 20px;
          color: #333;
        }

        form div {
          margin-bottom: 15px;
        }

        input {
          width: 90%;
          padding: 8px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 14px;
        }

        button {
          background: #2ecc71;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 15px;
        }

        button:hover {
          background: #27ae60;
        }
      `}</style>
      <h3>Add New Mobile</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            value={name}
            placeholder="Mobile Name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <input
            type="text"
            value={price}
            placeholder="Price"
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <button type="submit">➕ Add Mobile</button>
      </form>
    </div>
  );
}

export default AddMobile;
