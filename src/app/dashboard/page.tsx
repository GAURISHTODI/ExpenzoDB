"use client";
import { useEffect, useMemo, useState } from "react";
import { auth } from "@/lib/firebase-client";
import { onAuthStateChanged } from "firebase/auth";
import { TransactionsTable } from "@/components/TransactionsTable";
import { TransactionForm } from "@/components/TransactionForm";
import { CategoryChart } from "@/components/CategoryChart";
import { SummaryCards } from "@/components/SummaryCards";

export default function DashboardPage() {
	const [user, setUser] = useState<any>(null);
	const [transactions, setTransactions] = useState<any[]>([]);
	const [editing, setEditing] = useState<any | null>(null);
	const [showForm, setShowForm] = useState(false);
	const [filters, setFilters] = useState<{ categoryId?: string; from?: string; to?: string }>({});

	useEffect(() => onAuthStateChanged(auth, setUser), []);

	async function load() {
		if (!auth.currentUser) return;
		const token = await auth.currentUser.getIdToken();
		const params = new URLSearchParams(filters as any).toString();
		const res = await fetch(`/api/transactions${params ? `?${params}` : ""}`, { headers: { Authorization: `Bearer ${token}` } });
		const data = await res.json();
		setTransactions(data.transactions ?? []);
	}

	useEffect(() => { load(); }, [user, JSON.stringify(filters)]);

	const total = useMemo(() => transactions.reduce((s, t) => s + Number(t.amount), 0), [transactions]);
	const monthly = useMemo(() => {
		const now = new Date();
		return transactions.filter((t) => {
			const d = new Date(t.date);
			return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
		}).reduce((s, t) => s + Number(t.amount), 0);
	}, [transactions]);
	const byCategory = useMemo(() => {
		const map = new Map<string, number>();
		for (const t of transactions) {
			const name = t.category?.category_name ?? "Others";
			map.set(name, (map.get(name) ?? 0) + Number(t.amount));
		}
		return Array.from(map.entries()).map(([name, value]) => ({ name, value, total: value })).sort((a, b) => b.value - a.value);
	}, [transactions]);

	async function remove(id: number) {
		const token = await auth.currentUser?.getIdToken();
		await fetch(`/api/transactions/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
		load();
	}

	const topCategory = byCategory[0] ?? { name: "None", value: 0 };

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 ">
			<div className="max-w-7xl mx-auto space-y-8">
				{/* Header */}
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-4xl font-bold text-black mb-1">Dashboard</h1>
						<p className="text-black/60">Track your expenses and spending patterns</p>
					</div>
					<button 
						onClick={() => { setEditing(null); setShowForm(true); }} 
						className="rounded-lg px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-lg shadow-emerald-600/30 transition-all duration-200 hover:shadow-xl hover:shadow-emerald-600/40 hover:-translate-y-0.5"
					>
						+ Add Transaction
					</button>
				</div>

				{/* Key Metrics Cards */}
				<div className="grid md:grid-cols-3 gap-6">
					{/* Total Spent - Primary Card */}
					<div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-xl shadow-emerald-600/30 p-6 text-white">
						<div className="flex items-center justify-between mb-2">
							<p className="text-emerald-100 font-medium">Total Spent</p>
							<div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
								<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
						</div>
						<p className="text-4xl font-bold mb-1">₹{total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
						<p className="text-emerald-100 text-sm">{transactions.length} transactions</p>
					</div>

					{/* This Month */}
					<div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
						<div className="flex items-center justify-between mb-2">
							<p className="text-black font-medium">This Month</p>
							<div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
								<svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
								</svg>
							</div>
						</div>
						<p className="text-3xl font-bold text-black mb-1">₹{monthly.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
						<p className="text-black/60 text-sm">{((monthly / total) * 100 || 0).toFixed(1)}% of total</p>
					</div>

					{/* Top Category */}
					<div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
						<div className="flex items-center justify-between mb-2">
							<p className="text-black font-medium">Top Category</p>
							<div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center">
								<svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
								</svg>
							</div>
						</div>
						<p className="text-2xl font-bold text-black mb-1">{topCategory.name}</p>
						<p className="text-black/60 text-sm">₹{topCategory.value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
					</div>
				</div>

				{/* Main Content Grid */}
				<div className="grid lg:grid-cols-3 gap-6">
					{/* Transactions Section */}
					<div className="lg:col-span-2 space-y-4">
						<div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
							<div className="flex items-center justify-between mb-4">
								<h2 className="text-xl font-bold text-black">Recent Transactions</h2>
								<div className="flex gap-2">
									<input 
										className="border border-slate-300 rounded-lg px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" 
										type="date" 
										value={filters.from ?? ""} 
										onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value }))} 
										placeholder="From"
									/>
									<input 
										className="border border-slate-300 rounded-lg px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" 
										type="date" 
										value={filters.to ?? ""} 
										onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value }))}
										placeholder="To"
									/>
									<button 
										className="border border-slate-300 rounded-lg px-4 py-2 text-sm font-medium text-black hover:bg-slate-50 transition-colors" 
										onClick={() => setFilters({})}
									>
										Reset
									</button>
								</div>
							</div>
							<TransactionsTable
								items={transactions}
								onEdit={(tx) => { setEditing(tx); setShowForm(true); }}
								onDelete={remove}
							/>
						</div>
					</div>

					{/* Category Chart Section */}
					<div className="lg:col-span-1 mx-auto max-w-[370px]">
	<div className="bg-white rounded-2xl shadow-lg p-5 border border-slate-200">
		<h2 className="text-xl font-bold text-black mb-4">Spending by Category</h2>
		<div className="flex items-center justify-center p-2 h-[400px] w-[330px]">
			<CategoryChart data={byCategory.map((x) => ({ name: x.name, value: x.value }))} />
		</div>
	</div>
</div>



				</div>
			</div>

			{/* Transaction Form Modal */}
			{showForm && (
				<div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
					<div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
						<h2 className="text-2xl font-bold text-black mb-4">{editing ? "Edit" : "Add"} Transaction</h2>
						<TransactionForm
							initial={editing}
							onSaved={() => { setShowForm(false); load(); }}
							onCancel={() => setShowForm(false)}
						/>
					</div>
				</div>
			)}
		</div>
	);
}