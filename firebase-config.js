/**
 * Firebase Configuration for Drew & Flor Variety Shop
 * This file handles all Firebase initialization and database operations
 */

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmEsRdWrXoqnOQ6y1SYwOqnlGLOtfX6do",
  authDomain: "drewandflor-shop-96e20.firebaseapp.com",
  projectId: "drewandflor-shop-96e20",
  databaseURL: "https://drewandflor-shop-96e20-default-rtdb.firebaseio.com",
  storageBucket: "drewandflor-shop-96e20.firebasestorage.app",
  messagingSenderId: "80762071476",
  appId: "1:80762071476:web:2e218b70c852fc723beae1",
  measurementId: "G-P4GNXD7Z9H"
};

// Initialize Firebase
let firebaseApp;
let firebaseDB;
let firebaseAuth;
let firebaseInitialized = false;

function initializeFirebase() {
  return new Promise((resolve, reject) => {
    try {
      if (!firebaseInitialized) {
        firebaseApp = firebase.initializeApp(firebaseConfig);
        firebaseDB = firebase.database();
        firebaseAuth = firebase.auth();
        
        // Enable offline persistence for better performance
        firebaseDB.enableLogging(false);
        
        firebaseInitialized = true;
        console.log('✅ Firebase initialized successfully');
        resolve(true);
      } else {
        resolve(true);
      }
    } catch (error) {
      console.error('❌ Firebase initialization error:', error);
      reject(error);
    }
  });
}

/**
 * Save products to Firebase Realtime Database
 * Used by Admin.html to save product data
 */
function saveProductsToFirebase(productsData) {
  return new Promise((resolve, reject) => {
    initializeFirebase().then(() => {
      const productsRef = firebaseDB.ref('products');
      
      productsRef.set(productsData, (error) => {
        if (error) {
          console.error('❌ Error saving products to Firebase:', error);
          reject(error);
        } else {
          console.log('✅ Products saved to Firebase successfully');
          console.log('📊 Data:', {
            categories: Object.keys(productsData).length,
            timestamp: new Date().toLocaleTimeString()
          });
          resolve();
        }
      });
    }).catch(reject);
  });
}

/**
 * Load products from Firebase Realtime Database
 * Used by Drew&Flor-Shop.html to fetch product data
 */
function loadProductsFromFirebase() {
  return new Promise((resolve, reject) => {
    initializeFirebase().then(() => {
      const productsRef = firebaseDB.ref('products');
      
      productsRef.once('value', (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          console.log('✅ Products loaded from Firebase');
          console.log('📊 Loaded data:', {
            categories: Object.keys(data).length,
            timestamp: new Date().toLocaleTimeString()
          });
          resolve(data);
        } else {
          console.log('ℹ️ No products in Firebase yet');
          resolve({});
        }
      }, (error) => {
        console.error('❌ Error loading products from Firebase:', error);
        reject(error);
      });
    }).catch(reject);
  });
}

/**
 * Listen for real-time updates from Firebase
 * Used by Drew&Flor-Shop.html to watch for product changes
 */
function listenToProductUpdates(callback) {
  return initializeFirebase().then(() => {
    const productsRef = firebaseDB.ref('products');
    
    productsRef.on('value', (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('🔄 Real-time product update received');
        callback(data);
      }
    }, (error) => {
      console.error('❌ Error listening to updates:', error);
    });
    
    // Return unsubscribe function
    return () => productsRef.off('value');
  });
}

/**
 * Save tools data to Firebase
 * Used by Admin.html to save tools
 */
function saveToolsToFirebase(toolsData) {
  return new Promise((resolve, reject) => {
    initializeFirebase().then(() => {
      const toolsRef = firebaseDB.ref('tools');
      
      toolsRef.set(toolsData, (error) => {
        if (error) {
          console.error('❌ Error saving tools to Firebase:', error);
          reject(error);
        } else {
          console.log('✅ Tools saved to Firebase successfully');
          resolve();
        }
      });
    }).catch(reject);
  });
}

/**
 * Load tools from Firebase
 * Used by Drew&Flor-Shop.html to fetch tools
 */
function loadToolsFromFirebase() {
  return new Promise((resolve, reject) => {
    initializeFirebase().then(() => {
      const toolsRef = firebaseDB.ref('tools');
      
      toolsRef.once('value', (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          console.log('✅ Tools loaded from Firebase');
          resolve(data);
        } else {
          console.log('ℹ️ No tools in Firebase yet');
          resolve([]);
        }
      }, (error) => {
        console.error('❌ Error loading tools from Firebase:', error);
        reject(error);
      });
    }).catch(reject);
  });
}

/**
 * Listen for real-time tools updates
 */
function listenToToolsUpdates(callback) {
  return initializeFirebase().then(() => {
    const toolsRef = firebaseDB.ref('tools');
    
    toolsRef.on('value', (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('🔄 Real-time tools update received');
        callback(data);
      }
    }, (error) => {
      console.error('❌ Error listening to tools updates:', error);
    });
    
    // Return unsubscribe function
    return () => toolsRef.off('value');
  });
}

console.log('✅ Firebase config loaded and ready');
