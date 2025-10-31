import { NextRequest, NextResponse } from "next/server";
import { verifyIdToken } from "@/lib/firebase-admin";
import { ensureUser } from "@/lib/user";

export async function POST(req: NextRequest) {
	try {
		const authHeader = req.headers.get("authorization");
		if (!authHeader || !authHeader.startsWith("Bearer ")) {
			return NextResponse.json({ error: "Missing Authorization header" }, { status: 401 });
		}
		const idToken = authHeader.split(" ")[1];
		const decoded = await verifyIdToken(idToken);
		const { name = "User", email = "" } = decoded;
		const user = await ensureUser(decoded.uid, name, email);
		return NextResponse.json({ user });
	} catch (e: any) {
		return NextResponse.json({ error: e?.message ?? "Unable to ensure user" }, { status: 500 });
	}
}



