import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';


function EditMobile({ mobiles, onEdit }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    const mobile = mobiles.find((m) => m.id === Number(id));
    if (mobile) {
      setName(mobile.name);
      setPrice(mobile.price);
    }
  }, [id, mobiles]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) {
      alert('Please fill all fields');
      return;
    }

    onEdit({ id: Number(id), name, price });
    navigate('/');
  };

  return (
    <div className='edit-container'>
      <style>{`
        .edit-container {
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
          background: #3498db;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 15px;
        }

        button:hover {
          background: #2980b9;
        }
      `}</style>
      <h3>Edit Mobile</h3>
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
        <button type="submit">💾 Save Changes</button>
      </form>
    </div>
  );
}

export default EditMobile;
