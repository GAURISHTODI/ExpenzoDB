"use client";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase-client";

type Category = { category_id: number; category_name: string };

export function TransactionForm({ initial, onSaved, onCancel }: { initial?: any; onSaved: () => void; onCancel: () => void }) {
	const [title, setTitle] = useState(initial?.title ?? "");
	const [amount, setAmount] = useState(initial?.amount ?? "");
	const [date, setDate] = useState(initial?.date ? initial.date.slice(0, 10) : new Date().toISOString().slice(0, 10));
	const [notes, setNotes] = useState(initial?.notes ?? "");
	const [categoryId, setCategoryId] = useState<number | "">(initial?.category_id ?? "");
	const [categories, setCategories] = useState<Category[]>([]);

	useEffect(() => {
		fetch("/api/categories").then((r) => r.json()).then((d) => {
			setCategories(d.categories);
			// Preselect first category if none chosen
			if ((categoryId === "" || categoryId === undefined) && Array.isArray(d.categories) && d.categories.length > 0) {
				setCategoryId(d.categories[0].category_id);
			}
		});
	}, []);

	async function submit() {
		const user = auth.currentUser;
		if (!user) return;
		const token = await user.getIdToken();
		// Basic client-side validation
		if (!title.trim()) { alert("Title is required"); return; }
		if (!amount || isNaN(Number(amount))) { alert("Valid amount is required"); return; }
		if (!date) { alert("Date is required"); return; }
		if (!categoryId || categoryId === "") { alert("Category is required"); return; }

		const payload = { title: title.trim(), amount: Number(amount), date, notes: notes?.trim() || "", category_id: Number(categoryId) };
		const res = await fetch(initial ? `/api/transactions/${initial.transaction_id}` : "/api/transactions", {
			method: initial ? "PUT" : "POST",
			headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
			body: JSON.stringify(payload),
		});
		if (res.ok) {
			onSaved();
		} else {
			try {
				const err = await res.json();
				alert(err?.error || "Failed to save transaction");
			} catch {
				alert("Failed to save transaction");
			}
		}
	}

	return (
		<div className="grid gap-3">
			<input className="border rounded-md px-3 py-2 text-black" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
			<select className="border rounded-md px-3 py-2 text-black" value={categoryId} onChange={(e) => setCategoryId(Number(e.target.value))}>
				<option value="">Select category</option>
				{categories.map((c) => (
					<option key={c.category_id} value={c.category_id}>{c.category_name}</option>
				))}
			</select>
			<input className="border rounded-md px-3 py-2 text-black" placeholder="Amount" type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
			<input className="border rounded-md px-3 py-2 text-black" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
			<textarea className="border rounded-md px-3 py-2 text-black" placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
			<div className="flex gap-2 justify-end">
				<button onClick={onCancel} className="px-3 py-2 rounded-md border">Cancel</button>
				<button onClick={submit} className="px-3 py-2 rounded-md bg-emerald-600 text-white">{initial ? "Save" : "Add"}</button>
			</div>
		</div>
	);
}



