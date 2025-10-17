// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDAG-8TO3SEX6vkSlP8tKosf2m_X9vkHCE",
    authDomain: "gamesandfilm.firebaseapp.com",
    projectId: "gamesandfilm",
    storageBucket: "gamesandfilm.firebasestorage.app",
    messagingSenderId: "1070927763109",
    appId: "1:1070927763109:web:080681e7156a5d5a379f4c",
    databaseURL: "https://gamesandfilm-default-rtdb.firebaseio.com"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get a reference to the database service
const database = firebase.database();
