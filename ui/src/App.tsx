import { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import { Wallet } from 'lucide-react';
import './App.css';

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  created_at?: string;
}

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [sortOption, setSortOption] = useState('date_desc');

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (categoryFilter) queryParams.append('category', categoryFilter);
      if (dateFilter) queryParams.append('date', dateFilter);
      if (sortOption) queryParams.append('sort', sortOption);

      const res = await fetch(`http://localhost:3001/expenses?${queryParams.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setExpenses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [categoryFilter, dateFilter, sortOption]);

  return (
    <div className="container animate-fade-in">
      <header className="app-header">
        <div className="app-logo-bg">
          <Wallet className="app-logo-icon" size={32} />
        </div>
        <div>
          <h1 className="app-title text-gradient">FinTrack</h1>
          <p className="app-subtitle">Personal Expense Tracker</p>
        </div>
      </header>

      <div className="main-layout">
        <aside>
          <ExpenseForm onExpenseAdded={fetchExpenses} />
        </aside>

        <main>
          <ExpenseList
            expenses={expenses}
            loading={loading}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            dateFilter={dateFilter}
            setDateFilter={setDateFilter}
            sortOption={sortOption}
            setSortOption={setSortOption}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
