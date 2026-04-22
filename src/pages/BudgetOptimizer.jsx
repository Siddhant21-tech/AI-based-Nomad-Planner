import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MdAdd, MdDelete, MdLightbulb } from 'react-icons/md';
import { sampleExpenses, categoryColors } from '../data/demoData';
import { getBudgetAdvice } from '../utils/ai';
import { storage } from '../utils/storage';
import './BudgetOptimizer.css';

export default function BudgetOptimizer() {
    const [expenses, setExpenses] = useState(() => {
        const saved = storage.getExpenses();
        return saved.length > 0 ? saved : sampleExpenses;
    });
    const [newExp, setNewExp] = useState({ category: 'Food', description: '', amount: '', date: '' });
    const [tips, setTips] = useState([]);
    const [loadingTips, setLoadingTips] = useState(false);

    useEffect(() => { storage.setExpenses(expenses); }, [expenses]);

    const total = expenses.reduce((s, e) => s + e.amount, 0);
    const byCategory = {};
    expenses.forEach(e => { byCategory[e.category] = (byCategory[e.category] || 0) + e.amount; });
    const pieData = Object.entries(byCategory).map(([name, value]) => ({ name, value }));
    const barData = Object.entries(byCategory).map(([name, value]) => ({ name, amount: value }));

    const addExpense = () => {
        if (!newExp.description || !newExp.amount) return;
        const exp = { ...newExp, id: Date.now(), amount: parseFloat(newExp.amount), date: newExp.date || new Date().toISOString().split('T')[0] };
        setExpenses([...expenses, exp]);
        setNewExp({ category: 'Food', description: '', amount: '', date: '' });
    };

    const removeExpense = (id) => setExpenses(expenses.filter(e => e.id !== id));

    const fetchTips = async () => {
        setLoadingTips(true);
        const res = await getBudgetAdvice(expenses);
        setTips(res.tips || [res.text]);
        setLoadingTips(false);
    };

    return (
        <div className="budget-optimizer">
            <div className="page-header">
                <h1>💰 Budget Optimizer</h1>
                <p>Track spending and get AI-powered savings tips</p>
            </div>

            <div className="bo-top">
                <div className="bo-total glass-card">
                    <span className="bo-total-label">Total Spent</span>
                    <span className="bo-total-value">₹{total.toLocaleString()}</span>
                    <button className="btn btn-primary" onClick={fetchTips} disabled={loadingTips}>
                        <MdLightbulb /> {loadingTips ? 'Analyzing...' : 'Get AI Tips'}
                    </button>
                </div>

                <div className="bo-chart glass-card">
                    <h3>Spending Breakdown</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                                {pieData.map((entry, i) => <Cell key={i} fill={categoryColors[entry.name] || '#64748b'} />)}
                            </Pie>
                            <Tooltip formatter={(v) => `₹${v.toLocaleString()}`} contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="bo-legend">
                        {pieData.map(d => (
                            <span key={d.name} className="bo-legend-item">
                                <span className="bo-dot" style={{ background: categoryColors[d.name] }} />
                                {d.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {tips.length > 0 && (
                <motion.div className="bo-tips glass-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h3>🤖 AI Budget Tips</h3>
                    {tips.map((t, i) => <p key={i} className="bo-tip">{t}</p>)}
                </motion.div>
            )}

            <div className="bo-bar-section glass-card">
                <h3>Category-wise Spending</h3>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={barData}>
                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                        <YAxis stroke="#64748b" fontSize={12} />
                        <Tooltip formatter={(v) => `₹${v.toLocaleString()}`} contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }} />
                        <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                            {barData.map((entry, i) => <Cell key={i} fill={categoryColors[entry.name] || '#64748b'} />)}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="bo-add glass-card">
                <h3>Add Expense</h3>
                <div className="bo-add-form">
                    <select className="input-field" value={newExp.category} onChange={e => setNewExp({ ...newExp, category: e.target.value })}>
                        {Object.keys(categoryColors).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <input className="input-field" placeholder="Description" value={newExp.description} onChange={e => setNewExp({ ...newExp, description: e.target.value })} />
                    <input className="input-field" type="number" placeholder="Amount (₹)" value={newExp.amount} onChange={e => setNewExp({ ...newExp, amount: e.target.value })} />
                    <input className="input-field" type="date" value={newExp.date} onChange={e => setNewExp({ ...newExp, date: e.target.value })} />
                    <button className="btn btn-primary" onClick={addExpense}><MdAdd /> Add</button>
                </div>
            </div>

            <div className="bo-list glass-card">
                <h3>Expense History</h3>
                <div className="bo-table">
                    {expenses.map(e => (
                        <div key={e.id} className="bo-row">
                            <span className="bo-dot" style={{ background: categoryColors[e.category] }} />
                            <span className="bo-cat">{e.category}</span>
                            <span className="bo-desc">{e.description}</span>
                            <span className="bo-date">{e.date}</span>
                            <span className="bo-amt">₹{e.amount.toLocaleString()}</span>
                            <button className="btn-icon" onClick={() => removeExpense(e.id)}><MdDelete /></button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
