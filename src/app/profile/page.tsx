"use client";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase-client";
import { onAuthStateChanged } from "firebase/auth";

export default function ProfilePage() {
	const [user, setUser] = useState<any>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
			setUser(currentUser);
			setLoading(false);
		});
		return () => unsubscribe();
	}, []);

	if (loading) {
		return (
			<div className="flex items-center justify-center min-h-[400px]">
				<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
			</div>
		);
	}

	if (!user) {
		return (
			<div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-12 text-center">
				<div className="max-w-md mx-auto">
					<svg
						className="w-20 h-20 mx-auto mb-4 text-blue-400"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={1.5}
							d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
						/>
					</svg>
					<h2 className="text-2xl font-bold text-gray-800 mb-2">
						Profile Unavailable
					</h2>
					<p className="text-gray-600">
						Please login to view your profile information.
					</p>
				</div>
			</div>
		);
	}

	const initials = user.displayName
		? user.displayName
				.split(" ")
				.map((n: string) => n[0])
				.join("")
				.toUpperCase()
				.slice(0, 2)
		: user.email?.[0]?.toUpperCase() || "U";

	const formatDate = (timestamp: string | null) => {
		if (!timestamp) return "N/A";
		return new Date(timestamp).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
		});
	};

	return (
		<div className="max-w-4xl mx-auto">
			{/* Header Card */}
			<div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 mb-6 text-white">
				<div className="flex items-center gap-6">
					{/* Avatar */}
					<div className="relative">
						{user.photoURL ? (
							<img
								src={user.photoURL}
								alt={user.displayName || "User"}
								className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
							/>
						) : (
							<div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
								<span className="text-3xl font-bold">{initials}</span>
							</div>
						)}
						<div className="absolute bottom-0 right-0 w-6 h-6 bg-green-400 rounded-full border-2 border-white"></div>
					</div>

					{/* User Info */}
					<div className="flex-1">
						<h1 className="text-3xl font-bold mb-1">
							{user.displayName || "User"}
						</h1>
						<p className="text-blue-100 text-sm">{user.email}</p>
						{user.emailVerified && (
							<div className="mt-2 inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs">
								<svg
									className="w-4 h-4"
									fill="currentColor"
									viewBox="0 0 20 20"
								>
									<path
										fillRule="evenodd"
										d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
										clipRule="evenodd"
									/>
								</svg>
								Verified Account
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Details Cards */}
			<div className="grid md:grid-cols-2 gap-6">
				{/* Account Information */}
				<div className="bg-white rounded-xl shadow-lg p-6">
					<h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
						<svg
							className="w-5 h-5 text-blue-600"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
						Account Information
					</h2>
					<div className="space-y-4">
						<InfoRow label="Display Name" value={user.displayName || "Not set"} />
						<InfoRow label="Email Address" value={user.email || "N/A"} />
						<InfoRow
							label="Email Verified"
							value={
								<span
									className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
										user.emailVerified
											? "bg-green-100 text-green-800"
											: "bg-yellow-100 text-yellow-800"
									}`}
								>
									{user.emailVerified ? "Yes" : "No"}
								</span>
							}
						/>
						<InfoRow label="User ID" value={user.uid} mono />
					</div>
				</div>

				{/* Account Activity */}
				<div className="bg-white rounded-xl shadow-lg p-6">
					<h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
						<svg
							className="w-5 h-5 text-blue-600"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
						Account Activity
					</h2>
					<div className="space-y-4">
						<InfoRow
							label="Account Created"
							value={formatDate(user.metadata?.creationTime)}
						/>
						<InfoRow
							label="Last Sign In"
							value={formatDate(user.metadata?.lastSignInTime)}
						/>
						<InfoRow
							label="Provider"
							value={
								user.providerData?.[0]?.providerId
									?.replace(".com", "")
									.replace("google", "Google")
									.replace("password", "Email/Password") || "N/A"
							}
						/>
					</div>
				</div>
			</div>

			{/* Additional Details */}
			{user.phoneNumber && (
				<div className="bg-white rounded-xl shadow-lg p-6 mt-6">
					<h2 className="text-xl font-bold text-gray-800 mb-4">
						Contact Information
					</h2>
					<InfoRow label="Phone Number" value={user.phoneNumber} />
				</div>
			)}
		</div>
	);
}

function InfoRow({
	label,
	value,
	mono = false,
}: {
	label: string;
	value: React.ReactNode;
	mono?: boolean;
}) {
	return (
		<div className="flex flex-col gap-1">
			<span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
				{label}
			</span>
			<span
				className={`text-sm text-gray-900 ${
					mono ? "font-mono text-xs break-all" : ""
				}`}
			>
				{value}
			</span>
		</div>
	);
}