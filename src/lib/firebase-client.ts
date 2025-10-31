import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
	apiKey: "AIzaSyDfi8BRh_t7MakDDDOl0nfJxoKz3XQVRXo",
	authDomain: "expenzo-dbms.firebaseapp.com",
	projectId: "expenzo-dbms",
	storageBucket: "expenzo-dbms.firebasestorage.app",
	messagingSenderId: "711504722854",
	appId: "1:711504722854:web:359cc34d864dd03815ad67"
};

export const firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
