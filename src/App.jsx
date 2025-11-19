import { useState } from 'react'
import './App.css'
function App() {

  const  [items, setItems] = useState([
    { id: 1, name: "Bread", bought: false },
    { id: 2, name: "Milk", bought: false },
    { id: 3, name: "Eggs", bought: false },
    { id: 4, name: "Cheese", bought: false },
    { id: 5, name: "Tomatoes", bought: false },
    { id: 6, name: "Cucumbers", bought: false },
    { id: 8, name: "Pasta", bought: false },
    { id: 9, name: "Butter", bought: false },
  ]);


  const [newItem, setNewItem] = useState("");

 //dodaje produkt
   const addItem = () => {
    if (newItem.trim() === "") return;  

    const newProduct = { id: Date.now(), name: newItem, bought: false};

    setItems(items.concat(newProduct));

    setNewItem("");
  };
// zkresla: kupiony 
  const toggtBought= (id) =>{
    setItems(
      items.map((item) => item.id === id ? {...item, bought: !item.bought} : item)
    );
  };
//usuwa produkt
  const removeItems = (id) => {setItems(items.filter((item) => item.id !== id));

  };

  return (
    <>
  <h1>List produktow</h1>

      <input
        type="text"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Dodaj juz produkt"
      />
      <button onClick={addItem}>
        Dodaj
      </button>

      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              textDecoration: item.bought ? "line-through" : "none",
              marginBottom: "10px",
            }}
          >
            <span
              onClick={() => toggtBought(item.id)}
              style={{ cursor: "pointer", marginRight: "10px" }}
            >
              {item.name}
            </span>
            <button onClick={() => removeItems(item.id)}>Usuń</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default App
