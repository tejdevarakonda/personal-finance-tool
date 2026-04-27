import type { Expense } from '../App';
import { Filter, ArrowUpDown, Tag, Calendar, IndianRupee } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  loading: boolean;
  categoryFilter: string;
  setCategoryFilter: (cat: string) => void;
  dateFilter: string;
  setDateFilter: (date: string) => void;
  sortOption: string;
  setSortOption: (opt: string) => void;
}

export default function ExpenseList({
  expenses,
  loading,
  categoryFilter,
  setCategoryFilter,
  dateFilter,
  setDateFilter,
  sortOption,
  setSortOption
}: ExpenseListProps) {
  
  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0) / 100;

  return (
    <div className="glass-panel">
      <div className="list-header">
        <div className="list-title-wrap">
          <h2 className="list-title">Your Expenses</h2>
          <span className="badge">
            {expenses.length} item{expenses.length !== 1 ? 's' : ''}
          </span>
        </div>
        
        <div className="total-wrap">
          <div className="total-label">Total for current view</div>
          <div className="total-amount text-gradient">
             ₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      <div className="filters-bar">
        <div className="filter-item">
          <label className="form-group">
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <Filter size={14} /> Filter by Category
            </span>
            <select 
              className="form-control"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Food">Food & Dining</option>
              <option value="Transport">Transportation</option>
              <option value="Utilities">Utilities</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Shopping">Shopping</option>
              <option value="Other">Other</option>
            </select>
          </label>
        </div>

        <div className="filter-item">
          <label className="form-group">
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <Calendar size={14} /> Filter by Date
            </span>
            <input 
              type="date"
              className="form-control"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </label>
        </div>

        <div className="filter-item">
           <label className="form-group" style={{ marginBottom: 0 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <ArrowUpDown size={14} /> Sort By
            </span>
            <select 
              className="form-control"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="date_desc">Date: Newest First</option>
              <option value="date_asc">Date: Oldest First</option>
              <option value="amount_desc">Amount: Highest First</option>
              <option value="amount_asc">Amount: Lowest First</option>
            </select>
          </label>
        </div>
      </div>

      {loading ? (
        <div className="loading-skeleton">
          {[1,2,3,4].map(i => (
            <div key={i} className="skeleton-row"></div>
          ))}
        </div>
      ) : expenses.length === 0 ? (
        <div className="empty-state">
           <IndianRupee size={48} className="empty-icon" />
           <p className="empty-title">No expenses found</p>
           <p className="empty-subtitle">Try adjusting filters or add a new expense.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Details</th>
                <th>Category</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td className="col-date">
                    <Calendar size={14} style={{ display: 'none' }} className="mobile-icon" />
                    {new Date(expense.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="col-desc">
                    {expense.description ? expense.description : <span className="desc-empty">No description</span>}
                  </td>
                  <td className="col-cat">
                    <span className="category-tag">
                      <Tag size={12} />
                      {expense.category}
                    </span>
                  </td>
                  <td className="col-amount">
                    <span style={{ display: 'none' }} className="mobile-label">Amount: </span>
                    ₹{(expense.amount / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
