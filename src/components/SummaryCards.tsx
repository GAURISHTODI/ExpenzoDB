export function SummaryCards({ total, byCategory, monthly }: { total: number; byCategory: { name: string; total: number }[]; monthly: number }) {
	return (
		<div className="grid sm:grid-cols-3 gap-4 mb-6">
			<div className="rounded-xl p-4 bg-gradient-to-br from-emerald-50 to-white border">
				<div className="text-xs text-zinc-500">Total Spent</div>
				<div className="text-2xl font-bold">₹{total.toFixed(2)}</div>
			</div>
			<div className="rounded-xl p-4 bg-gradient-to-br from-indigo-50 to-white border">
				<div className="text-xs text-zinc-500">This Month</div>
				<div className="text-2xl font-bold">₹{monthly.toFixed(2)}</div>
			</div>
			<div className="rounded-xl p-4 bg-gradient-to-br from-rose-50 to-white border">
				<div className="text-xs text-zinc-500">Top Category</div>
				<div className="text-2xl font-bold">{byCategory[0]?.name ?? "-"}</div>
			</div>
		</div>
	);
}



