"use client";
import { auth } from "@/lib/firebase-client";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
	const router = useRouter();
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
			const res = await signInWithEmailAndPassword(auth, email, password);
			const token = await res.user.getIdToken();
			await ensureUser(token);
			router.push("/dashboard");
		} catch (err: any) {
			setError(err.message);
		}
	}

	return (
		<div className="max-w-md mx-auto bg-white rounded-xl shadow p-6">
			<h1 className="text-2xl font-bold mb-1 text-black">Login</h1>
			<p className="text-s text-zinc-500 mb-6">Don’t have an account? <a className="text-emerald-600" href="/signup">Sign Up</a></p>
			<form onSubmit={onSubmit} className="grid gap-4">
				<input className="border rounded-md px-3 py-2 text-black" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
				<input className="border rounded-md px-3 py-2 text-black" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
				{error && <div className="text-red-600 text-sm">{error}</div>}
				<button className="rounded-md px-3 py-2 bg-emerald-600 text-white">Login</button>
			</form>
		</div>
	);
}



