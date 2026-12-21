import React, { useState } from 'react';
import './style.css';

function ExpenseForm({ onAdd }) {
  const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
      const [category, setCategory] = useState('Food');

        const handleAdd = () => {
            if (!name.trim() || !amount) return;
                onAdd({ name, amount: Number(amount), category });
                    setName('');
                        setAmount('');
                          };

                            return (
                                <div style={{ background: 'white', padding: '16px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                                      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Expense name, e.g. Chai" style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount Rs." style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid #ddd' }} />
                                                            <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: '12px', borderRadius: '10px', border: '1px solid #ddd' }}>
                                                                      <option>Food</option>
                                                                                <option>Travel</option>
                                                                                          <option>Shopping</option>
                                                                                                    <option>Study</option>
                                                                                                              <option>Other</option>
                                                                                                                      </select>
                                                                                                                            </div>
                                                                                                                                  <button onClick={handleAdd} style={{ width: '100%', marginTop: '12px', padding: '13px', borderRadius: '10px', background: '#7c3aed', color: 'white', border: 'none', fontWeight: 'bold' }}>+ Add Expense</button>
                                                                                                                                      </div>
                                                                                                                                        );
                                                                                                                                        }

                                                                                                                                        function ExpenseItem({ item, onDelete }) {
                                                                                                                                          const icons = { Food: '🍔', Travel: '🚌', Shopping: '🛍️', Study: '📚', Other: '✨' };
                                                                                                                                            return (
                                                                                                                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '14px', borderRadius: '14px', marginTop: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                                                                                                                                                      <div>
                                                                                                                                                              <div style={{ fontWeight: 'bold' }}>{icons[item.category]} {item.name}</div>
                                                                                                                                                                      <small style={{ color: '#666' }}>{item.category}</small>
                                                                                                                                                                            </div>
                                                                                                                                                                                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                                                                                                                                                          <b style={{ color: '#7c3aed' }}>Rs. {item.amount}</b>
                                                                                                                                                                                                  <button onClick={() => onDelete(item.id)} style={{ border: 'none', background: 'none' }}>❌</button>
                                                                                                                                                                                                        </div>
                                                                                                                                                                                                            </div>
                                                                                                                                                                                                              );
                                                                                                                                                                                                              }

                                                                                                                                                                                                              export default function App() {
                                                                                                                                                                                                                const [expenses, setExpenses] = useState([]);
                                                                                                                                                                                                                  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

                                                                                                                                                                                                                    const addExpense = (data) => setExpenses([{ id: Date.now(), ...data }, ...expenses]);
                                                                                                                                                                                                                      const deleteExpense = (id) => setExpenses(expenses.filter((item) => item.id !== id));

                                                                                                                                                                                                                        return (
                                                                                                                                                                                                                            <div style={{ minHeight: '100vh', background: '#f5f3ff', padding: '20px', fontFamily: 'sans-serif' }}>
                                                                                                                                                                                                                                  <div style={{ maxWidth: '500px', margin: '0 auto' }}>
                                                                                                                                                                                                                                          <div style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)', color: 'white', padding: '24px', borderRadius: '20px', textAlign: 'center' }}>
                                                                                                                                                                                                                                                    <h1 style={{ margin: '0' }}>ExpenseMate</h1>
                                                                                                                                                                                                                                                              <p style={{ margin: '6px 0 16px' }}>Smart Expense Tracker</p>
                                                                                                                                                                                                                                                                        <small>Total Expense</small>
                                                                                                                                                                                                                                                                                  <h2 style={{ margin: '4px 0 0', fontSize: '34px' }}>Rs. {total}</h2>
                                                                                                                                                                                                                                                                                          </div>

                                                                                                                                                                                                                                                                                                  <div style={{ marginTop: '16px' }}>
                                                                                                                                                                                                                                                                                                            <ExpenseForm onAdd={addExpense} />
                                                                                                                                                                                                                                                                                                                    </div>

                                                                                                                                                                                                                                                                                                                            <h3>Recent Expenses ({expenses.length})</h3>
                                                                                                                                                                                                                                                                                                                                    {expenses.length === 0 && <p style={{ color: '#666', textAlign: 'center' }}>No expenses yet. Add your first expense.</p>}
                                                                                                                                                                                                                                                                                                                                            {expenses.map((item) => (
                                                                                                                                                                                                                                                                                                                                                      <ExpenseItem key={item.id} item={item} onDelete={deleteExpense} />
                                                                                                                                                                                                                                                                                                                                                              ))}
                                                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                                                                          );
                                                                                                                                                                                                                                                                                                                                                                          }
