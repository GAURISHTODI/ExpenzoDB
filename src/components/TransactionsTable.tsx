type Tx = {
	transaction_id: number;
	title: string;
	amount: number;
	date: string;
	category?: { category_name: string } | null;
};

export function TransactionsTable({ items, onEdit, onDelete }: { items: Tx[]; onEdit: (tx: Tx) => void; onDelete: (id: number) => void }) {
	return (
		<div className="overflow-x-auto rounded-lg border border-slate-200">
			<table className="min-w-full text-sm">
				<thead className="bg-slate-50">
					<tr>
						<th className="text-left px-4 py-3 font-semibold text-black">Title</th>
						<th className="text-left px-4 py-3 font-semibold text-black">Category</th>
						<th className="text-right px-4 py-3 font-semibold text-black">Amount</th>
						<th className="text-left px-4 py-3 font-semibold text-black">Date</th>
						<th className="text-center px-4 py-3 font-semibold text-black">Actions</th>
					</tr>
				</thead>
				<tbody>
					{items.map((tx) => (
						<tr key={tx.transaction_id} className="border-t border-slate-200 hover:bg-slate-50 transition-colors">
							<td className="px-4 py-3 font-medium text-black">{tx.title}</td>
							<td className="px-4 py-3 text-black">{tx.category?.category_name ?? "-"}</td>
							<td className="px-4 py-3 text-right font-semibold text-black">₹{Number(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
							<td className="px-4 py-3 text-black">{new Date(tx.date).toLocaleDateString('en-IN')}</td>
							<td className="px-4 py-3 text-center space-x-2">
								<button 
									className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm" 
									onClick={() => onEdit(tx)}
								>
									Edit
								</button>
								<button 
									className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm" 
									onClick={() => onDelete(tx.transaction_id)}
								>
									Delete
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}