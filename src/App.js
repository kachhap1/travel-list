import { useState } from "react";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: true },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 2, description: "Charger", quantity: 1, packed: false },
];

export default function App() {
  return <div className="app">
    <Logo />
    <Form />
    <PackingList />
    <Stats />
  </div>

}

function Logo() {
  return <h1>🌴 Far Away 🏖</h1>
}

function Form() {
  const [description, setDescription] = useState(""); //create state and use tht state as value of input field
  const [quantity, setQuantity] = useState(1);


  //eventhandler func
  function handleSubmit(e) {
    e.preventDefault();

    if (!description) return;

    console.log(e);

    const newItem = { description, quantity, packed: false, id: Date.now() };
    console.log(newItem);

    setDescription("");
    setQuantity(1);
  }


  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your trip? 😊</h3>
      <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
        {/* <option value={1}></option>
        <option value={2}></option> */}
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>{num}</option>
        ))}
      </select>
      <input type="text" placeholder="Item..." value={description} onChange={(e) => setDescription(e.target.value)} />
      <button>Add</button>
    </form>
  )
}

function Item({ item }) {
  return (
    <li>
      <span style={item.packed ? { textDecoration: 'line-through' } : {}}>
        {item.quantity} {item.description}
      </span>
      <button>❌</button>
    </li>
  );
}

function PackingList() {
  return (
    <div>
      <ul className="list">
        {initialItems.map((item) => (
          <Item item={item} />))}
      </ul>
    </div>
  );
}

function Stats() {
  return (
    <footer className="stats">
      <em>
        👜You have x items on your list, and you are already packedX (%X)
      </em>
    </footer>)
}