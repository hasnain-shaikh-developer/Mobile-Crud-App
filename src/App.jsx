import "./App.css";
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddMobile from "./pages/AddMobile";
import EditMobile from "./pages/EditMobile";
import { loadMobiles, saveMobiles } from "./utils/storage";


function App() {
  const [mobiles, setMobiles] = useState([]);

  useEffect(() => {
    const data = loadMobiles();
    setMobiles(data);
  }, []);

  const handleAdd = (mobile) => {
    const updated = [...mobiles, mobile];
    setMobiles(updated);
    saveMobiles(updated);
  };

  const handleDelete = (id) => {
    const updated = mobiles.filter((m) => m.id !== id);
    setMobiles(updated);
    saveMobiles(updated);
  };

  const handleEdit = (updatedMobile) => {
    const updated = mobiles.map((m) =>
      m.id === updatedMobile.id ? updatedMobile : m
    );
    setMobiles(updated);
    saveMobiles(updated);
  };

  return (
    <BrowserRouter>
    <style>{`
        nav {
          background: #2c3e50;
          color: white;
          padding: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: Arial, sans-serif;
        }

        nav h2 {
          margin: 0;
        }

        nav a {
          color: #ecf0f1;
          text-decoration: none;
          margin-left: 15px;
          font-size: 16px;
        }

        nav a:hover {
          text-decoration: underline;
        }

        div.main-container {
          padding: 20px;
          font-family: Arial, sans-serif;
        }
      `}</style>

      <nav>
        <h2>📱 Mobile CRUD App</h2>
        <Link to="/" style={{ margin: "0 10px", color: "#fff" }}>Home</Link>
        <Link to="/add" style={{ color: "#fff" }}>Add Mobile</Link>
      </nav>

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home mobiles={mobiles} onDelete={handleDelete} />} />
          <Route path="/add" element={<AddMobile onAdd={handleAdd} />} />
          <Route path="/edit/:id" element={<EditMobile mobiles={mobiles} onEdit={handleEdit} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
