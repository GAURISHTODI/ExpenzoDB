import * as admin from "firebase-admin";
import fs from "node:fs";
import path from "node:path";
import serviceAccountJson from "./serviceAccount.json" assert { type: "json" };

let app: admin.app.App | undefined;

if (!admin.apps.length) {
    // Strong preference: use inline JSON committed at src/lib/serviceAccount.json
    let creds: any = serviceAccountJson as any;

    // Normalize escaped newlines if present (harmless if already real newlines)
    if (creds?.private_key && typeof creds.private_key === "string") {
        creds.private_key = creds.private_key.replace(/\\n/g, "\n");
    }

    app = admin.initializeApp({
        credential: admin.credential.cert(creds),
        projectId: creds.project_id,
    });
}

export async function verifyIdToken(idToken: string): Promise<admin.auth.DecodedIdToken> {
	return await admin.auth().verifyIdToken(idToken);
}
