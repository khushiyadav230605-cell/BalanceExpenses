import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const addTransaction = (e) => {
    e.preventDefault();

    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: +amount,
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((item) => item.id !== id));
  };

  const income = transactions
    .filter((item) => item.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter((item) => item.amount < 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income + expense;

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <h2>Balance: ₹{balance}</h2>

      <form onSubmit={addTransaction}>
        <input
          type="text"
          placeholder="Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount (+income, -expense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button>Add</button>
      </form>

      <ul>
        {transactions.map((item) => (
          <li key={item.id}>
            {item.text} ₹{item.amount}
            <button onClick={() => deleteTransaction(item.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
