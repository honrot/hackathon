import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyCeEROMTwhzCNRT_TtLloulfuCJiAYyyCw",
    authDomain: "hack-a-thon-fd09e.firebaseapp.com",
    storageBucket: "hack-a-thon-fd09e.firebasestorage.app",
    messagingSenderId: "884434373569",
    appId: "1:884434373569:web:6a34c176c8baaab8dffd40",
    measurementId: "G-XD1HX20F05",
    projectId: "hack-a-thon-fd09e",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);