import React from 'react';
import { Link } from 'react-router-dom';

function MobileCard({ mobile, onDelete }) {
  return (
    <div className="mobile-card">
      <h3>{mobile.name}</h3>
      <p>Brand: {mobile.brand}</p>
      <p>Price: ${mobile.price}</p>

      <div className="mobile-card-actions">
        <Link to={`/edit/${mobile.id}`} className="edit-btn">
          Edit
        </Link>
        <button onClick={() => onDelete(mobile.id)} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
}

export default MobileCard;
