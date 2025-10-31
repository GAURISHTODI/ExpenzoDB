import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
	let categories = await prisma.category.findMany({ orderBy: { category_name: "asc" } });
	if (categories.length === 0) {
		const defaults = ["Food", "Travel", "Rent", "Shopping", "Others"];
		for (const name of defaults) {
			await prisma.category.upsert({
				where: { category_name: name },
				update: {},
				create: { category_name: name },
			});
		}
		categories = await prisma.category.findMany({ orderBy: { category_name: "asc" } });
	}
	return NextResponse.json({ categories });
}



