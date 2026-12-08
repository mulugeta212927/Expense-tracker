
import { useState } from "react";

function TransactionForm({ addTransaction }) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Other");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter valid transaction details");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date: new Date().toLocaleDateString()
    };

    addTransaction(newTransaction);

    setTitle("");
    setAmount("");
    setType("income");
    setCategory("Other");
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>

      <h2>Add Transaction</h2>

      <label>Transaction Title</label>
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label>Amount (ETB)</label>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        min="0.01"
        step="0.01"
        required
      />

      <label>Transaction Type</label>
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <label>Category</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Other">Other</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Education">Education</option>
        <option value="Salary">Salary</option>
        <option value="Shopping">Shopping</option>
        <option value="Health">Health</option>
        <option value="Entertainment">Entertainment</option>
      </select>

      <button type="submit">
        Add Transaction
      </button>

    </form>
  );
}

export default TransactionForm;
