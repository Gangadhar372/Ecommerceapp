import React, { useEffect, useState } from "react";
import axios from "axios";

function Items() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/items").then((res) => setItems(res.data));
  }, []);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Items</h2>
      <div className="filter-wrapper">
        <input
          type="text"
          className="filter-input"
          placeholder="Filter by name"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        />
      </div>
      <ul>
        {filteredItems.map((item) => (
          <li key={item._id}>
            {item.name} <br /> Rs {item.price} <br /> {item.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Items;