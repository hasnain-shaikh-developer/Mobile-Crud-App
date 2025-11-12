import React from 'react';
import { Link } from 'react-router-dom';


function Home({ mobiles, onDelete }) {

  
  return (
    <div className='home-container'>
      <style>{`
        .home-container {
          max-width: 600px;
          margin: 40px auto;
          padding: 20px;
          border-radius: 8px;
          background: #f5f5f5;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          text-align: center;
          font-family: Arial, sans-serif;
        }

        h3 {
          color: #333;
          margin-bottom: 20px;
        }

        p {
          color: #333;
        }

        ul {
          list-style: none;
          padding: 0;
        }

        li {
          background: #fff;
          margin-bottom: 15px;
          padding: 15px;
          border-radius: 6px;
          box-shadow: 0 0 5px rgba(0,0,0,0.1);
          text-align: left;
        }

        li strong {
          font-size: 18px;
          color: #333;
        }

        li div {
          margin-top: 10px;
        }

        a {
          text-decoration: none;
          color: #007bff;
          font-weight: bold;
        }

        a:hover {
          text-decoration: underline;
        }

        button {
          background: #e74c3c;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 4px;
          cursor: pointer;
        }

        button:hover {
          background: #c0392b;
        }
      `}</style>
      <h3>📱 Mobiles List</h3>
      {mobiles.length === 0 ? (
        <p>No mobiles added yet.</p>
      ) : (
        <ul>
          {mobiles.map((mobile) => (
            <li key={mobile.id} style={{ marginBottom: "10px" }}>
              <strong>{mobile.name}</strong> - ${mobile.price}
              <div>
                <Link to={`/edit/${mobile.id}`} style={{ marginRight: "10px" }}>
                  ✏️ Edit
                </Link>
                <button onClick={() => onDelete(mobile.id)}>
                  🗑️ Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home;
