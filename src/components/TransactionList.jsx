
import { Trash2 } from "lucide-react";

function TransactionList({
  transactions,
  deleteTransaction,
  search,
  setSearch,
  filter,
  setFilter
}) {

  const filteredTransactions = transactions.filter(item => {

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="transaction-list">

      <h2>Transaction History</h2>

      <div className="filter-controls">

        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Transactions</option>
          <option value="income">Income</option>
          <option value="expense">Expenses</option>
        </select>

      </div>

      {filteredTransactions.length === 0 ? (

        <p className="empty-message">
          No transactions found.
        </p>

      ) : (

        filteredTransactions.map(item => (

          <div className="transaction-item" key={item.id}>

            <div>
              <h3>{item.title}</h3>
              <p>{item.category} • {item.date}</p>
            </div>

            <div className="transaction-right">

              <strong className={item.type}>
                {item.type === "income" ? "+" : "-"}
                {item.amount.toFixed(2)} ETB
              </strong>

              <button
                className="delete-btn"
                onClick={() => deleteTransaction(item.id)}
                aria-label="Delete transaction"
              >
                <Trash2 size={18} />
              </button>

            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default TransactionList;
