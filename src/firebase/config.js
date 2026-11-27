// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCYSuEI6HJGw4ddF6-gdZw4KmqQ6XvwnoA",
  authDomain: "finance-bot-408f1.firebaseapp.com",
  projectId: "finance-bot-408f1",
  storageBucket: "finance-bot-408f1.firebasestorage.app",
  messagingSenderId: "594434497802",
  appId: "1:594434497802:web:1de3a2e8f0ff9efe376ef3",
  measurementId: "G-P8BWSV1HKH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);