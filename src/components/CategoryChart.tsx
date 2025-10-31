"use client";
import { Pie, PieChart, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = ["#10b981", "#6366f1", "#f43f5e", "#f59e0b", "#14b8a6"];

export function CategoryChart({ data }: { data: { name: string; value: number }[] }) {
	return (
		<div className="w-full h-64 bg-white rounded-xl border p-3">
			<ResponsiveContainer width="100%" height="100%">
				<PieChart>
					<Pie data={data} dataKey="value" nameKey="name" outerRadius={90} label>
						{data.map((_, idx) => (
							<Cell key={idx} fill={COLORS[idx % COLORS.length]} />
						))}
					</Pie>
					<Tooltip />
				</PieChart>
			</ResponsiveContainer>
		</div>
	);
}



