import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const handeLogOut = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    const filtered = data.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
  };

  const sortAZ = () => {
    const sorted = [...filteredData].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
    setFilteredData(sorted);
  };

  const sortZA = () => {
    const sorted = [...filteredData].sort((a, b) =>
      b.title.localeCompare(a.title)
    );
    setFilteredData(sorted);
  };

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        let response = await fetch("https://api.escuelajs.co/api/v1/products");
        let result = await response.json();
        setData(result);
        setFilteredData(result);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // ✅ Правильная проверка загрузки:
  if (loading) {
    return (
      <div className="loader-wrapper">
        <div className="custom-loader"></div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>MyShop</h1>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearch}
        />
        <div className="sort-buttons">
          <button onClick={sortAZ}>Sort A-Z</button>
          <button onClick={sortZA}>Sort Z-A</button>
        </div>
        <button onClick={handeLogOut} className="logout-btn">
          Logout
        </button>
      </header>

      <div className="card-list">
        {filteredData.map((card) => (
          <Link to={`/home/${card.id}`} key={card.id} className="card">
            <img src={card.images[0]} alt={card.title} />
            <div className="card-content">
              <h2>{card.title}</h2>
              <p>{card.description.slice(0, 60)}...</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
