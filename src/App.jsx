
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

import "./App.css";

function App() {

  const [transactions, setTransactions] = useState(() => {
    try {
      const savedTransactions = localStorage.getItem("transactions");
      return savedTransactions
        ? JSON.parse(savedTransactions)
        : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  function addTransaction(newTransaction) {
    setTransactions(previous => [
      newTransaction,
      ...previous
    ]);
  }

  function deleteTransaction(id) {
    setTransactions(previous =>
      previous.filter(item => item.id !== id)
    );
  }

  return (
    <div className="app">

      <Navbar />

      <main className="container">

        <div className="welcome">
          <h1>Dashboard</h1>
          <p>Track your money and manage your finances.</p>
        </div>

        <Summary transactions={transactions} />

        <div className="main-content">

          <TransactionForm
            addTransaction={addTransaction}
          />

          <TransactionList
            transactions={transactions}
            deleteTransaction={deleteTransaction}
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
          />

        </div>

      </main>

    </div>
  );
}

export default App;
