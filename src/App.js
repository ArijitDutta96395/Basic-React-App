import './App.css';
import { FaMoneyBillWave, FaExchangeAlt, FaHistory, FaCreditCard } from 'react-icons/fa';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Your Banking</h1>
      </header>
      <main className="App-main">
        <div className="account-summary">
          <h2>Checking Account</h2>
          <div className="balance">
            <FaMoneyBillWave className="icon" />
            <h3>Current Balance: $2,543.87</h3>
          </div>
        </div>
        
        <div className="quick-actions">
          <div className="action-item">
            <FaExchangeAlt className="icon" />
            <p>Transfer</p>
          </div>
          <div className="action-item">
            <FaHistory className="icon" />
            <p>History</p>
          </div>
          <div className="action-item">
            <FaCreditCard className="icon" />
            <p>Cards</p>
          </div>
        </div>

        <div className="recent-transactions">
          <h3>Recent Transactions</h3>
          <div className="transaction">
            <p>Grocery Store</p>
            <p className="amount">-$45.23</p>
          </div>
          <div className="transaction">
            <p>Direct Deposit</p>
            <p className="amount positive">+$1,250.00</p>
          </div>
          <div className="transaction">
            <p>Restaurant</p>
            <p className="amount">-$32.50</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
