# Firebase Setup Guide

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: "upcycled-streetwear"
4. Choose whether to enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Firestore Database

1. In your Firebase project, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" for development
4. Select a location (choose closest to your users)
5. Click "Done"

## Step 3: Enable Authentication

1. Go to "Authentication" in the Firebase console
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" authentication
5. Click "Save"

## Step 4: Create Admin User

1. In Authentication, go to "Users" tab
2. Click "Add user"
3. Enter email: admin@upcycled.com
4. Enter password: admin123
5. Click "Add user"

## Step 5: Get Firebase Configuration

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" and choose "Web"
4. Register app with name "Upcycled Streetwear"
5. Copy the configuration object

## Step 6: Update Application Config

1. Open `src/firebase/config.js`
2. Replace the placeholder config with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

## Step 7: Set Up Firestore Rules

1. Go to Firestore Database > Rules
2. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Step 8: Test the Application

1. Start the development server: `npm run dev`
2. Open http://localhost:5173
3. Login with:
   - Email: admin@upcycled.com
   - Password: admin123

## Security Notes

- For production, set up proper Firestore security rules
- Use environment variables for Firebase config
- Implement proper user roles and permissions
- Set up Firebase Storage for image uploads if needed

## Troubleshooting

### Common Issues:

1. **Authentication Error**: Make sure you've created the admin user in Firebase
2. **Database Permission Error**: Check Firestore rules
3. **Config Error**: Verify your Firebase configuration is correct
4. **CORS Error**: Make sure your Firebase project settings are correct

### Getting Help:

- Check Firebase documentation
- Review browser console for errors
- Verify all Firebase services are enabled
