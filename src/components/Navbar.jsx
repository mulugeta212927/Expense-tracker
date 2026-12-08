
import { Wallet } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Wallet size={28} />
        <h2>Expense Tracker</h2>
      </div>

      <span className="nav-text">
        Personal Finance Manager
      </span>
    </nav>
  );
}

export default Navbar;
