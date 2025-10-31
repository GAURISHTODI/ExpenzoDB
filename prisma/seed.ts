import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
	// Seed categories
	const categories = ["Food", "Travel", "Rent", "Shopping", "Others"];
	for (const name of categories) {
		await prisma.category.upsert({
			where: { category_name: name },
			update: {},
			create: { category_name: name },
		});
	}

	// Optional demo user
	const demoUser = await prisma.user.upsert({
		where: { firebase_uid: "demo" },
		update: {},
		create: { firebase_uid: "demo", name: "Demo User", email: "demo@example.com" },
	});

	const allCategories = await prisma.category.findMany();
	if ((await prisma.transaction.count({ where: { user_id: demoUser.user_id } })) === 0) {
		const sample = [
			{ title: "Paneer Tikka", amount: 250.5, category: "Food" },
			{ title: "Uber Ride", amount: 320, category: "Travel" },
			{ title: "Monthly Rent", amount: 12000, category: "Rent" },
			{ title: "T-Shirt", amount: 799, category: "Shopping" },
			{ title: "Misc Expense", amount: 150, category: "Others" },
		];
		for (const s of sample) {
			const catId = allCategories.find((c) => c.category_name === s.category)?.category_id!;
			await prisma.transaction.create({
				data: {
					user_id: demoUser.user_id,
					title: s.title,
					amount: s.amount,
					date: new Date(),
					category_id: catId,
				},
			});
		}
	}
}

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});



