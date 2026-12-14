// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD3MkyulKEsMPr7zIGh8ktpqob3HOvA03g",
  authDomain: "contact-book-react-55133.firebaseapp.com",
  projectId: "contact-book-react-55133",
  storageBucket: "contact-book-react-55133.firebasestorage.app",
  messagingSenderId: "128730693608",
  appId: "1:128730693608:web:3982b742dedeffce872e5d",
  measurementId: "G-EJL9DJ22BG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export default db