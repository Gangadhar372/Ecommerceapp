// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function ItemList() {
//   const [items, setItems] = useState([]);
//   const [filter, setFilter] = useState("");
//   const [cart, setCart] = useState(() => {
//     const saved = localStorage.getItem("cart");
//     return saved ? JSON.parse(saved) : [];
//   });

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/items").then((res) => setItems(res.data));
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const filteredItems = items.filter(item =>
//     item.name.toLowerCase().includes(filter.toLowerCase())
//   );

//   const addToCart = (item) => {
//     setCart([...cart, item]);
//   };

//   return (
//     <div className="container">
//       <h2>Items</h2>
//       <input
//         type="text"
//         className="filter-input"
//         placeholder="Filter by name"
//         value={filter}
//         onChange={e => setFilter(e.target.value)}
//       />
//       <ul className="item-list">
//         {filteredItems.map(item => (
//           <li key={item._id}>
//             {item.image && (
//               <img
//                 src={item.image}
//                 alt={item.name}
//               />
//             )}
//             <div className="item-details">
//               <h3>{item.name}</h3>
//               <p>Rs {item.price}</p>
//               <p>{item.description}</p>
//             </div>
//             <button onClick={() => addToCart(item)}>Add to Cart</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default ItemList;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// 
// function ItemList() {
  // const [items, setItems] = useState([]);
  // const [filter, setFilter] = useState("");
  // const [cart, setCart] = useState(() => {
    // const saved = localStorage.getItem("cart");
    // return saved ? JSON.parse(saved) : [];
  // });
// 
  // useEffect(() => {
    // axios.get("http://localhost:5000/api/items").then((res) => setItems(res.data));
  // }, []);
// 
  // useEffect(() => {
    // localStorage.setItem("cart", JSON.stringify(cart));
  // }, [cart]);
// 
  // const filteredItems = items.filter(item =>
    // item.name.toLowerCase().includes(filter.toLowerCase())
  // );
// 
  // const addToCart = (item) => {
    // setCart([...cart, item]);
  // };
// 
  // return (
    // <div className="container">
      // {/* <h2>Items</h2> */}
      // {/* <div className="filter-wrap"> */}
        // {/* <input */}
          // type="text"
          // className="filter-input"
          // placeholder="Filter by name"
          // value={filter}
          // onChange={e => setFilter(e.target.value)}
        // />
      // {/* </div> */}
      // {/* <ul className="item-list"> */}
        // {/* {filteredItems.map(item => ( */}
          // <li key={item._id}>
            // {item.image && (
              // {/* // <img */}
                // src={item.image}
                // alt={item.name}
              // />
            // )}
            // {/* <div className="item-details"> */}
              // {/* <h3>{item.name}</h3> */}
              // {/* <p>Rs {item.price}</p> */}
              // {/* <p>{item.description}</p> */}
            // {/* </div> */}
            // {/* <button onClick={() => addToCart(item)}>Add to Cart</button> */}
          // {/* </li> */}
        // ))}
      // {/* </ul> */}
    // {/* </div> */}
  // );
// }
// 
// export default ItemList

import React, { useEffect, useState } from "react";
import axios from "axios";

function ItemList() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    axios.get("http://localhost:5000/api/items").then((res) => setItems(res.data));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="container">
      <h2>Items</h2>
      <div className="filter-wrap">
        <input
          type="text"
          className="filter-input"
          placeholder="Filter by name"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        />
      </div>
      <ul className="item-list">
        {filteredItems.length === 0 ? (
          <li style={{ textAlign: "center", color: "#888", padding: "20px" }}>
            Not in the list
          </li>
        ) : (
          filteredItems.map(item => (
            <li key={item._id}>
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                />
              )}
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>Rs {item.price}</p>
                <p>{item.description}</p>
              </div>
              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default ItemList