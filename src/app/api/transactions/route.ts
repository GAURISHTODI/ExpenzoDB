import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyIdToken } from "@/lib/firebase-admin";
import { ensureUser, getUserIdByFirebaseUid } from "@/lib/user";

// Utility: Extract authenticated user ID from request
async function getUserIdFromRequest(req: NextRequest): Promise<number> {
	try {
		const authHeader = req.headers.get("authorization");
		if (!authHeader?.startsWith("Bearer ")) throw new Error("Unauthorized");

		const token = authHeader.split(" ")[1];
		const decoded = await verifyIdToken(token);

		// Try to find existing user
		let userId = await getUserIdByFirebaseUid(decoded.uid);

		// Create user if doesn't exist
		if (!userId) {
			const user = await ensureUser(
				decoded.uid,
				decoded.name ?? "User",
				decoded.email ?? ""
			);
			userId = user.user_id;
		}

		return userId;
	} catch (err) {
		console.error("Auth error:", err);
		throw new Error("Unauthorized");
	}
}

/* ---------------------- GET: Fetch transactions ---------------------- */
export async function GET(req: NextRequest) {
	try {
		const userId = await getUserIdFromRequest(req);
		const { searchParams } = new URL(req.url);

		const categoryId = searchParams.get("categoryId");
		const from = searchParams.get("from");
		const to = searchParams.get("to");

		const where: any = { user_id: userId };
		if (categoryId) where.category_id = Number(categoryId);
		if (from || to)
			where.date = {
				gte: from ? new Date(from) : undefined,
				lte: to ? new Date(to) : undefined,
			};

		const transactions = await prisma.transaction.findMany({
			where,
			orderBy: { date: "desc" },
			include: { category: true },
		});

		return NextResponse.json({ transactions });
	} catch (err: any) {
		console.error("GET /transactions error:", err);
		return NextResponse.json(
			{ error: err.message ?? "Failed to fetch transactions" },
			{ status: 401 }
		);
	}
}

/* ---------------------- POST: Add new transaction ---------------------- */
export async function POST(req: NextRequest) {
	try {
		const userId = await getUserIdFromRequest(req);
		const body = await req.json();

		// Validate required fields
		if (!body.category_id || !body.title || !body.amount || !body.date) {
			return NextResponse.json(
				{ error: "Missing required fields" },
				{ status: 400 }
			);
		}

		const created = await prisma.transaction.create({
			data: {
				user_id: userId,
				category_id: Number(body.category_id),
				title: body.title.trim(),
				amount: Number(body.amount),
				date: new Date(body.date),
				notes: body.notes?.trim() || null,
			},
			include: { category: true },
		});

		return NextResponse.json({ transaction: created });
	} catch (err: any) {
		console.error("POST /transactions error:", err);
		return NextResponse.json(
			{ error: err.message ?? "Unable to create transaction" },
			{ status: 400 }
		);
	}
}
