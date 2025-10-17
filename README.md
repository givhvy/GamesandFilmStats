# Movies & Games Tracker

A simple, modern web app to track movies you've watched and games you've played with Firebase real-time sync.

## Features

- Track movies and games
- Simple rating system (Good/Bad)
- Progress tracking (Complete/Doing)
- Real-time sync with Firebase
- Clean black & white modern design

## Setup Instructions

### 1. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Go to **Project Settings** > **Your apps** > Click **Web app** icon
4. Copy your Firebase configuration
5. Open `firebase-config.js` and replace the config values:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
    databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com"
};
```

### 2. Enable Firebase Realtime Database

1. In Firebase Console, go to **Realtime Database**
2. Click **Create Database**
3. Choose your location
4. Start in **test mode** (you can change security rules later)

### 3. Deploy to Vercel

1. Push this code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Click **Import Project**
4. Import from your GitHub repository
5. Deploy!

## Local Development

Simply open `index.html` in your browser after configuring Firebase.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- Firebase Realtime Database
