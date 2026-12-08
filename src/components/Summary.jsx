
import {
  Wallet,
  TrendingUp,
  TrendingDown
} from "lucide-react";

function Summary({ transactions }) {

  const income = transactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expense;

  return (
    <div className="summary">

      <div className="summary-card balance-card">
        <Wallet />
        <h3>Total Balance</h3>
        <h2>{balance.toFixed(2)} ETB</h2>
      </div>

      <div className="summary-card income-card">
        <TrendingUp />
        <h3>Total Income</h3>
        <h2>{income.toFixed(2)} ETB</h2>
      </div>

      <div className="summary-card expense-card">
        <TrendingDown />
        <h3>Total Expenses</h3>
        <h2>{expense.toFixed(2)} ETB</h2>
      </div>

    </div>
  );
}

export default Summary;
