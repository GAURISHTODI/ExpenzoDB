"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase-client";
import { onAuthStateChanged, signOut } from "firebase/auth";

export function Navbar() {
	const [user, setUser] = useState<null | { email: string }>(null);
	useEffect(() => {
		return onAuthStateChanged(auth, (u) => {
			setUser(u ? { email: u.email ?? "" } : null);
		});
	}, []);

	return (
		<header className="w-full border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
			<div className="container mx-auto px-4 py-3 max-w-6xl flex items-center justify-between">
				<Link href="/" className="font-semibold text-lg">
					<span className="text-emerald-600">Expenzo</span> 💸
				</Link>
				<div className="text-xs hidden sm:block">Made By Gaurish Todi, 23BCI0262</div>
				<nav className="flex items-center gap-3 text-sm">
					<Link href="/dashboard" className="hover:text-emerald-600">Dashboard</Link>
					<Link href="/profile" className="hover:text-emerald-600">Profile</Link>
					{user ? (
						<button onClick={() => signOut(auth)} className="rounded-md px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700">Logout</button>
					) : (
						<Link href="/login" className="rounded-md px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700">Login</Link>
					)}
				</nav>
			</div>
		</header>
	);
}



