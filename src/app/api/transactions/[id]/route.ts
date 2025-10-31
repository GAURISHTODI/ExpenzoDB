import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyIdToken } from "@/lib/firebase-admin";
import { getUserIdByFirebaseUid } from "@/lib/user";

// Helper to get transaction ID robustly
function extractId(req: NextRequest, params?: { id?: string }) {
    // Use params if passed (Route Handler convention)
    if (params && params.id) return params.id;
    // Next.js 13-16 sometimes passes it via URL
    const match = req.url.match(/\/api\/transactions\/(\d+)/);
    if (match) return match[1];
    // Newer Next.js exports routeParams
    //@ts-ignore
    if (req.nextUrl && req.nextUrl.pathname) {
        const arr = req.nextUrl.pathname.split("/");
        const idx = arr.indexOf("transactions");
        if (idx !== -1 && arr[idx + 1]) return arr[idx + 1];
    }
    return undefined;
}

async function getUserIdFromRequest(req: NextRequest) {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new Error("Unauthorized");
    }
    const token = authHeader.split(" ")[1];
    const decoded = await verifyIdToken(token);
    const userId = await getUserIdByFirebaseUid(decoded.uid);
    if (!userId) throw new Error("Unauthorized");
    return userId;
}

export async function PUT(req: NextRequest, context: { params?: { id: string } } = {}) {
    try {
        const userId = await getUserIdFromRequest(req);
        const id = extractId(req, context.params);
        if (!id) throw new Error("No transaction_id passed");
        const body = await req.json();
        const updated = await prisma.transaction.update({
            where: { transaction_id: Number(id) },
            data: {
                user_id: userId,
                category_id: Number(body.category_id),
                title: body.title,
                amount: Number(body.amount),
                date: new Date(body.date),
                notes: body.notes ?? null,
            },
        });
        return NextResponse.json({ transaction: updated });
    } catch (e: any) {
        return NextResponse.json({ error: e?.message ?? "Unable to update" }, { status: 400 });
    }
}

export async function DELETE(req: NextRequest, context: { params?: { id: string } } = {}) {
    try {
        const userId = await getUserIdFromRequest(req);
        const id = extractId(req, context.params);
        if (!id) throw new Error("No transaction_id passed");
        // ensure it belongs to the user
        const tx = await prisma.transaction.findUnique({ where: { transaction_id: Number(id) } });
        if (!tx || tx.user_id !== userId) {
            return NextResponse.json({ error: "Not found" }, { status: 404 });
        }
        await prisma.transaction.delete({ where: { transaction_id: Number(id) } });
        return NextResponse.json({ ok: true });
    } catch (e: any) {
        return NextResponse.json({ error: e?.message ?? "Unable to delete" }, { status: 400 });
    }
}



