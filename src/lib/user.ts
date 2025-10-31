import { prisma } from "@/lib/prisma";

export async function ensureUser(firebaseUid: string, name: string, email: string) {
	const existing = await prisma.user.findUnique({ where: { firebase_uid: firebaseUid } });
	if (existing) return existing;
	return prisma.user.create({
		data: {
			firebase_uid: firebaseUid,
			name,
			email,
		},
	});
}

export async function getUserIdByFirebaseUid(firebaseUid: string) {
	const user = await prisma.user.findUnique({ where: { firebase_uid: firebaseUid } });
	return user?.user_id ?? null;
}



