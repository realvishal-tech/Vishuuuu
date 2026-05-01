// Firebase Configuration for Vishal's Portfolio
// ==============================================
// INSTRUCTIONS: Replace with your actual Firebase config from https://console.firebase.google.com
//
// Steps to set up Firebase:
// 1. Go to https://console.firebase.google.com
// 2. Click "Add project" and follow the setup wizard
// 3. In your project dashboard, click the web icon (</>)
// 4. Register your app and copy the config object
// 5. Replace the placeholder values below with your actual config
// 6. Add Firebase SDK scripts to your HTML files (see bottom of this file)
// 7. Uncomment the initialization code below

const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// ==============================================
// Firebase is currently DISABLED
// The portfolio uses localStorage for all data storage
//
// To enable Firebase Firestore for real-time data:
// 1. Replace the config values above with your real Firebase config
// 2. Add these scripts to your HTML <head>:
//    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"></script>
//    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore-compat.js"></script>
//    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-auth-compat.js"></script>
// 3. Uncomment the initialization code below
// 4. Update the admin panel to use Firestore instead of localStorage
// ==============================================

/*
// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Firestore collection references
const projectsCollection = db.collection('projects');
const skillsCollection = db.collection('skills');
const messagesCollection = db.collection('messages');

// Example: Save a message to Firestore
async function saveMessageToFirestore(messageData) {
  try {
    await messagesCollection.add({
      ...messageData,
      timestamp: firebase.firestore.FieldValue.serverTimestamp()
    });
    console.log('Message saved to Firestore');
  } catch (error) {
    console.error('Error saving message:', error);
  }
}

// Example: Get all projects from Firestore
async function getProjectsFromFirestore() {
  try {
    const snapshot = await projectsCollection.orderBy('createdAt', 'desc').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting projects:', error);
    return [];
  }
}

// Export for use in other files
export { app, db, auth, projectsCollection, skillsCollection, messagesCollection };
*/

console.log('[Portfolio] Firebase config loaded - currently using localStorage mode');
console.log('[Portfolio] To enable Firebase, follow the instructions in js/firebase-config.js');
