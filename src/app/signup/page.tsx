"use client";
import { auth } from "@/lib/firebase-client";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
	const router = useRouter();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);

	async function ensureUser(idToken: string) {
		await fetch("/api/auth/ensure-user", {
			method: "POST",
			headers: { Authorization: `Bearer ${idToken}` },
		});
	}

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		try {
			const res = await createUserWithEmailAndPassword(auth, email, password);
			await updateProfile(res.user, { displayName: name });
			const token = await res.user.getIdToken();
			await ensureUser(token);
			router.push("/dashboard?welcome=1");
		} catch (err: any) {
			setError(err.message);
		}
	}

	return (
		<div className="max-w-md mx-auto bg-white rounded-xl shadow p-6">
			<h1 className="text-2xl font-bold mb-1 text-black">Create account</h1>
			<p className="text-xs text-zinc-500 mb-2">Built by Gaurish Todi (23BCI0262)</p>
			<form onSubmit={onSubmit} className="grid gap-4">
				<input
					className="border rounded-md px-3 py-2 text-black"
					placeholder="Full name"
					value={name}
					onChange={(e) => setName(e.target.value)}
				/>
				<input
					className="border rounded-md px-3 py-2 text-black"
					placeholder="Email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>
				<input
					className="border rounded-md px-3 py-2 text-black"
					placeholder="Password"
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				{error && <div className="text-red-600 text-sm">{error}</div>}
				<button className="rounded-md px-3 py-2 bg-emerald-600 text-white hover:bg-emerald-700">
					Sign up
				</button>
			</form>
		</div>
	);
}

