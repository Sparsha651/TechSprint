import { initializeApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCK_n69CK2HmJLwhX-EJmvdahdKtiD-jXg",
  authDomain: "acre-aura.firebaseapp.com",
  databaseURL: "https://acre-aura-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "acre-aura",
  storageBucket: "acre-aura.firebasestorage.app",
  messagingSenderId: "757407434654",
  appId: "1:757407434654:web:7b9c9bb2f04426f72af88f"
};

const app = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);

export const database = getDatabase(app);